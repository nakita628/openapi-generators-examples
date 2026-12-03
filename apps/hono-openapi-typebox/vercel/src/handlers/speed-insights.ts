import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const speedInsightsHandler = new Hono().post(
  '/speed-insights/toggle',
  describeRoute({
    description: '',
    operationId: 'createSpeedInsightsToggle',
    security: [],
    tags: [],
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  changed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  value: Type.Union([Type.Literal(false), Type.Literal(true)]),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description:
          'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
      },
      '401': { description: 'The request is not authorized.' },
      '402': { description: '' },
      '403': { description: 'You do not have permission to access this resource.' },
      '404': { description: '' },
      '410': { description: '' },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
  validator('json', toStandardSchemaV1(Type.Object({ value: Type.Boolean() }))),
  (c) => { throw new Error('Not implemented') },
)
