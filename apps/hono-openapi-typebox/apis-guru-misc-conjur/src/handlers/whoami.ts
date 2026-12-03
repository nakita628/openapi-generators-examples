import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UnauthorizedErrorResponse } from '../components'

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

export const whoamiHandler = new Hono().get(
  '/whoami',
  describeRoute({
    description:
      'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
    operationId: 'whoAmI',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    account: Type.Optional(
                      Type.String({
                        description: 'The account attribute of the client provided access token.',
                        examples: ['dev'],
                      }),
                    ),
                    client_ip: Type.Optional(
                      Type.String({
                        description:
                          'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
                        examples: ['127.0.0.1'],
                      }),
                    ),
                    token_issued_at: Type.Optional(
                      Type.String({
                        description:
                          'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
                        examples: ['2017-08-04T22:27:20+00:00'],
                      }),
                    ),
                    user_agent: Type.Optional(
                      Type.String({
                        description: 'The incoming request HTTP user agent header.',
                        examples: [
                          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
                        ],
                      }),
                    ),
                    username: Type.Optional(
                      Type.String({
                        description: 'The username attribute of the provided access token.',
                        examples: ['admin'],
                      }),
                    ),
                  },
                  { description: 'Information about the client making a request' },
                ),
              ),
            ),
          },
        },
        description: 'Details about the client making the request',
      },
      '401': UnauthorizedErrorResponse,
    },
    security: [{ conjurAuth: [] }],
    summary: 'Provides information about the client making an API request.',
    tags: ['status'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
