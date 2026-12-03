import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401ResponseSchema, GetAllAccountResponseSchema } from '../components'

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
    operationId: 'GetAllAccounts',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  _embedded: Type.Optional(Type.Array(GetAllAccountResponseSchema)),
                  _links: Type.Optional(
                    Type.Object({
                      first: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      last: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=4&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      next: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=3&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      prev: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                      self: Type.Optional(
                        Type.Object({
                          href: Type.Optional(
                            Type.String({
                              examples: [
                                'https://api.nexmo.com/beta/chatapp-accounts?page_number=1&page_size=10',
                              ],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  page_number: Type.Optional(Type.Integer({ examples: [1] })),
                  page_size: Type.Optional(Type.Integer({ examples: [10] })),
                }),
              ),
            ),
          },
        },
        description: 'OK.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
        },
        description: 'Unauthorized.',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve all accounts you own',
    tags: ['Account'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        provider: Type.Optional(
          Type.Union([
            Type.Literal('messenger'),
            Type.Literal('viber_service_msg'),
            Type.Literal('whatsapp'),
          ]),
        ),
        page_number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
