import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProviderDefinitionSchema, ErrorResponse } from '../components'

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

export const aiGatewayHandler = new Hono().get(
  '/ai-gateway/providers',
  describeRoute({
    operationId: 'getAIGatewayProviders',
    summary: 'List AI Gateway providers and models',
    tags: ['aiGateway'],
    security: [],
    responses: {
      '200': {
        description: 'The mapping of providers and supported models',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  providers: Type.Optional(Type.Record(Type.String(), ProviderDefinitionSchema)),
                }),
              ),
            ),
          },
        },
      },
      default: ErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
