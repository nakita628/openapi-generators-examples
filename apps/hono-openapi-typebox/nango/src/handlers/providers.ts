import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProviderTemplateFunctionSchema,
  ProviderSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
} from '../components'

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

export const providersHandler = new Hono()
  .get(
    '/providers',
    describeRoute({
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      responses: {
        '200': {
          description: 'Successfully returned a list of available providers',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Array(ProviderSchema) })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider',
    describeRoute({
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      responses: {
        '200': {
          description: 'Successfully returned a specific provider',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ data: ProviderSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider/templates',
    describeRoute({
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      responses: {
        '200': {
          description: "Successfully returned the provider's template functions",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Array(ProviderTemplateFunctionSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ provider: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
