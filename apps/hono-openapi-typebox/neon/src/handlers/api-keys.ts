import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
  GeneralErrorResponse,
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

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    describeRoute({
      summary: 'Get a list of API keys',
      description:
        'Retrieves the API keys for your Neon account.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['API Key'],
      operationId: 'listApiKeys',
      responses: {
        '200': {
          description: 'Returned the API keys for the Neon account',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(ApiKeysListResponseItemSchema, {
                    examples: [
                      [
                        {
                          id: 165432,
                          name: 'mykey_1',
                          created_at: '2022-11-15T20:13:35Z',
                          created_by: {
                            id: '629982cc-de05-43db-ae16-28f2399c4910',
                            name: 'John Smith',
                            image: 'http://link.to.image',
                          },
                          last_used_at: '2022-11-15T20:22:51Z',
                          last_used_from_addr: '192.0.2.255',
                        },
                        {
                          id: 165433,
                          name: 'mykey_2',
                          created_at: '2022-11-15T20:12:36Z',
                          created_by: {
                            id: '629982cc-de05-43db-ae16-28f2399c4910',
                            name: 'John Smith',
                            image: 'http://link.to.image',
                          },
                          last_used_at: '2022-11-15T20:15:04Z',
                          last_used_from_addr: '192.0.2.255',
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    describeRoute({
      summary: 'Create an API key',
      description:
        'Creates an API key.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['API Key'],
      operationId: 'createApiKey',
      responses: {
        '200': {
          description: 'Created an API key',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiKeyCreateResponseSchema)),
              example: {
                id: 165434,
                key: '9v1faketcjbl4sn1013keyd43n2a8qlfakeog8yvp40hx16keyjo1bpds4y2dfms3',
                name: 'mykey',
                created_at: '2022-11-15T20:13:35Z',
                created_by: '629982cc-de05-43db-ae16-28f2399c4910',
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ApiKeyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:key_id',
    describeRoute({
      summary: 'Revoke an API key',
      description:
        'Revokes the specified API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for your Neon account.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      tags: ['API Key'],
      operationId: 'revokeApiKey',
      responses: {
        '200': {
          description: 'Revoked the specified API key',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiKeyRevokeResponseSchema)),
              example: {
                id: 165435,
                name: 'mykey',
                created_at: '2022-11-15T20:13:35Z',
                created_by: '629982cc-de05-43db-ae16-28f2399c4910',
                last_used_at: '2022-11-15T20:15:04Z',
                last_used_from_addr: '192.0.2.255',
                revoked: true,
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          key_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
