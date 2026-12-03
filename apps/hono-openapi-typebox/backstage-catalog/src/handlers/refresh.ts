import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponseResponse } from '../components'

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

export const refreshHandler = new Hono().post(
  '/refresh',
  describeRoute({
    operationId: 'RefreshEntity',
    tags: ['Entity'],
    description: 'Refresh the entity related to entityRef.',
    responses: {
      '200': { description: 'Refreshed' },
      '400': ErrorResponseResponse,
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          authorizationToken: Type.Optional(Type.String()),
          entityRef: Type.String({
            description: 'The reference to a single entity that should be refreshed',
          }),
        },
        {
          additionalProperties: false,
          description: 'Options for requesting a refresh of entities in the catalog.',
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
