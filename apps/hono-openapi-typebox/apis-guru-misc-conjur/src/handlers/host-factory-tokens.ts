import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestResponse,
  InadequatePrivilegesResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityResponse,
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

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    describeRoute({
      description:
        'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
      operationId: 'createToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      cidr: Type.Array(Type.String()),
                      expiration: Type.String(),
                      token: Type.String(),
                    }),
                    {
                      examples: [
                        [
                          {
                            cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                            expiration: '2017-08-04T22:27:20+00:00',
                            token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
                          },
                          {
                            cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                            expiration: '2017-08-04T22:27:20+00:00',
                            token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
                          },
                        ],
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Zero or more tokens were created and delivered in the response body',
        },
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Creates one or more host identity tokens.',
      tags: ['host factory'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            cidr: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Number of host tokens to create',
                examples: [['127.0.0.1/32']],
              }),
            ),
            count: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            expiration: Type.String({
              description: '`ISO 8601 datetime` denoting a requested expiration time.',
              examples: ['2017-08-04T22:27:20+00:00'],
            }),
            host_factory: Type.String({
              description: 'Fully qualified host factory ID',
              examples: ['myorg:host_factory:hf-db'],
            }),
          },
          {
            examples: [
              {
                expiration: '2017-08-04T22:27:20+00:00',
                host_factory: 'myorg:hosty_factory:hf-db',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    describeRoute({
      description:
        'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
      operationId: 'revokeToken',
      responses: {
        '204': { description: 'Token was successfully revoked' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Revokes a token, immediately disabling it.',
      tags: ['host factory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String({
            examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'],
          }),
        }),
      ),
    ),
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
