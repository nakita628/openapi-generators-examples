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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: '**Test Endpoint**\nReturns the information about the Medium API\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  developer: Type.Optional(
                    Type.String({
                      description: "Full name of the API's developer",
                      examples: ['Nishu Jain'],
                    }),
                  ),
                  documentation: Type.Optional(
                    Type.String({
                      description: "Link to the Medium API's documentation",
                      examples: ['https://docs.mediumapi.com'],
                    }),
                  ),
                  email: Type.Optional(
                    Type.String({
                      description: 'Email ID of the developer',
                      examples: ['nishu@mediumapi.com'],
                    }),
                  ),
                  linkedin: Type.Optional(
                    Type.String({
                      description: 'LinkedIn Page URL',
                      examples: ['https://www.linkedin.com/company/medium-api'],
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'Full name of the API', examples: ['Medium API'] }),
                  ),
                  twitter: Type.Optional(
                    Type.String({
                      description: 'Twitter Profile URL',
                      examples: ['https://twitter.com/medium_api'],
                    }),
                  ),
                  website: Type.Optional(
                    Type.String({
                      description: "Link to the Medium API's website",
                      examples: ['https://mediumapi.com'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Welcome',
    tags: ['Welcome'],
  }),
  (c) => { throw new Error('Not implemented') },
)
