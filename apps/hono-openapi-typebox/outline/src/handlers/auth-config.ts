import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RateLimitedResponse } from '../components'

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

export const authConfigHandler = new Hono().post(
  '/auth.config',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    security: [],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({
                      name: Type.Optional(Type.String({ examples: ['Acme Inc'] })),
                      hostname: Type.Optional(
                        Type.String({ examples: ['acme-inc.getoutline.com'] }),
                      ),
                      services: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ examples: ['slack'] })),
                            name: Type.Optional(Type.String({ examples: ['Slack'] })),
                            authUrl: Type.Optional(
                              Type.String({
                                examples: ['https://acme-inc.getoutline.com/auth/slack'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '429': RateLimitedResponse,
    },
    operationId: 'authConfig',
  }),
  (c) => { throw new Error('Not implemented') },
)
