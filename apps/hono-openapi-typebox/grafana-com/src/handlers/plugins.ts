import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorConflictSchema, ErrorNotFoundSchema, FormattedApiPluginSchema } from '../components'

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

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  describeRoute({
    operationId: 'getPlugin',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FormattedApiPluginSchema)) },
        },
        description: 'OK',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorNotFoundSchema)) },
        },
        description: 'Element not found',
      },
      '409': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorConflictSchema)) },
        },
        description: 'Invalid arguments: wrong or missing parameters',
      },
    },
    summary: 'Fetches a plugin by slug or id',
    tags: ['plugins'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ version: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
