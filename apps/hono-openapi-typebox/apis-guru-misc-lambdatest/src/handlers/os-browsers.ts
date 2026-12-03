import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccessDeniedSchema, OsBrowsersSchema } from '../components'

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

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  describeRoute({
    description: 'Fetch all os browsers combinations available on lambdatest platform.',
    operationId: 'os-browsers',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(OsBrowsersSchema)) } },
        description: 'successful operation',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedSchema)) },
        },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch all available os-browser combinations.',
    tags: ['Get OS-Browsers'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ os: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
