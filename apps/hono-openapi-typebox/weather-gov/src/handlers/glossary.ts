import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonLdContextSchema, ErrorResponse } from '../components'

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

export const glossaryHandler = new Hono().get(
  '/glossary',
  describeRoute({
    description: 'Returns glossary terms',
    operationId: 'glossary',
    responses: {
      '200': {
        description: 'A set of glossary terms',
        headers: {
          'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
          'X-Request-Id': { $ref: '#/components/headers/RequestId' },
          'X-Server-Id': { $ref: '#/components/headers/ServerId' },
        },
        content: {
          'application/ld+json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  '@context': Type.Optional(JsonLdContextSchema),
                  glossary: Type.Optional(
                    Type.Array(
                      Type.Object({
                        term: Type.Optional(Type.String({ description: 'The term being defined' })),
                        definition: Type.Optional(
                          Type.String({ description: 'A definition for the term' }),
                        ),
                      }),
                      { description: 'A list of glossary terms' },
                    ),
                  ),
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
