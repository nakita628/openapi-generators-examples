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

export const seerHandler = new Hono().get(
  '/seer/models/',
  describeRoute({
    operationId: 'listSeerModels',
    description:
      'Get list of actively used LLM model names from Seer.\n\nReturns the list of AI models that are currently used in production in Seer.\nThis endpoint does not require authentication and can be used to discover which models Seer uses.\n\nRequests to this endpoint should use the region-specific domain\neg. `us.sentry.io` or `de.sentry.io`',
    summary: 'List Seer AI Models',
    tags: ['Seer'],
    security: [{ auth_token: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    models: Type.Array(Type.String(), {
                      description: 'Names of the LLM models Seer uses',
                    }),
                  },
                  {
                    description:
                      'Response containing list of actively used LLM model names from Seer.',
                  },
                ),
              ),
            ),
          },
        },
        description: '',
      },
    },
    servers: [{ url: 'https://{region}.sentry.io/api/0' }],
  }),
  (c) => { throw new Error('Not implemented') },
)
