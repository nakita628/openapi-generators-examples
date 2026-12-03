import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ListServiceVersionsResponseSchema } from '../components'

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

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  describeRoute({
    summary: 'List service versions',
    tags: ['Service'],
    operationId: 'ListServiceVersions',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListServiceVersionsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        visible_until: Type.Optional(
          Type.Union([Type.Literal('end-of-availability'), Type.Literal('end-of-life')], {
            default: 'end-of-availability',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
