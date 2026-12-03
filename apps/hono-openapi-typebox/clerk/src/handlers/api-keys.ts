import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    describeRoute({
      operationId: 'getApiKeys',
      summary: 'Get API Keys',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object(
                        {
                          object: Type.Literal('api_key'),
                          id: Type.String({
                            pattern: '^ak_[0-9A-Fa-f]{32}$',
                            examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                          }),
                          type: Type.String({ minLength: 3, examples: ['api_key'] }),
                          subject: Type.String({
                            pattern: '^(user|org|mch)_\\w{27}$',
                            examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                          }),
                          name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                          description: Type.Optional(
                            Type.Union([
                              Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                              Type.Null(),
                            ]),
                          ),
                          claims: Type.Union([
                            Type.Any({ examples: [{ foo: 'bar' }] }),
                            Type.Null(),
                          ]),
                          scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                          revoked: Type.Boolean({ examples: [false] }),
                          revocation_reason: Type.Union([
                            Type.String({ examples: ['Revoked by user'] }),
                            Type.Null(),
                          ]),
                          expired: Type.Boolean({ examples: [false] }),
                          expiration: Type.Union([
                            Type.Number({
                              description:
                                'The timestamp for when the API key will expire, in milliseconds',
                              examples: [1716883200],
                            }),
                            Type.Null(),
                          ]),
                          created_by: Type.Union([
                            Type.String({
                              pattern: '^user_\\w{27}$',
                              examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                            }),
                            Type.Null(),
                          ]),
                          last_used_at: Type.Union([
                            Type.Number({
                              description:
                                'The timestamp for when the API key was last used, in milliseconds',
                              examples: [1716883200],
                            }),
                            Type.Null(),
                          ]),
                          created_at: Type.Number({
                            description:
                              'The timestamp for when the API key was created, in milliseconds',
                            examples: [1716883200],
                          }),
                          updated_at: Type.Number({
                            description:
                              'The timestamp for when the API key was last updated, in milliseconds',
                            examples: [1716883200],
                          }),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    total_count: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String({ minLength: 3, default: 'api_key' })),
          subject: Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
          include_invalid: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '10',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '0',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          query: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    describeRoute({
      operationId: 'createApiKey',
      summary: 'Create an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('api_key'),
                      id: Type.String({
                        pattern: '^ak_[0-9A-Fa-f]{32}$',
                        examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Type.String({ minLength: 3, examples: ['api_key'] }),
                      subject: Type.String({
                        pattern: '^(user|org|mch)_\\w{27}$',
                        examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                          Type.Null(),
                        ]),
                      ),
                      claims: Type.Union([Type.Any({ examples: [{ foo: 'bar' }] }), Type.Null()]),
                      scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                      secret: Type.String({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_by: Type.Union([
                        Type.String({
                          pattern: '^user_\\w{27}$',
                          examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        examples: [1716883200],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        examples: [1716883200],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            type: Type.Optional(Type.String({ minLength: 3, maxLength: 25, default: 'api_key' })),
            name: Type.String({ pattern: '^(\\S(.*\\S)?)?$', minLength: 3 }),
            description: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
            subject: Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
            claims: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            scopes: Type.Optional(Type.Array(Type.String(), { default: [] })),
            created_by: Type.Optional(
              Type.Union([Type.String({ pattern: '^user_\\w{27}$' }), Type.Null()]),
            ),
            seconds_until_expiration: Type.Optional(
              Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2147483647 }), Type.Null()]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'getApiKey',
      summary: 'Get an API Key by ID',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('api_key'),
                      id: Type.String({
                        pattern: '^ak_[0-9A-Fa-f]{32}$',
                        examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Type.String({ minLength: 3, examples: ['api_key'] }),
                      subject: Type.String({
                        pattern: '^(user|org|mch)_\\w{27}$',
                        examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                          Type.Null(),
                        ]),
                      ),
                      claims: Type.Union([Type.Any({ examples: [{ foo: 'bar' }] }), Type.Null()]),
                      scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_by: Type.Union([
                        Type.String({
                          pattern: '^user_\\w{27}$',
                          examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        examples: [1716883200],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        examples: [1716883200],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'deleteApiKey',
      summary: 'Delete an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                    object: Type.Literal('api_key'),
                    deleted: Type.Literal(true),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'updateApiKey',
      summary: 'Update an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('api_key'),
                      id: Type.String({
                        pattern: '^ak_[0-9A-Fa-f]{32}$',
                        examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Type.String({ minLength: 3, examples: ['api_key'] }),
                      subject: Type.String({
                        pattern: '^(user|org|mch)_\\w{27}$',
                        examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                          Type.Null(),
                        ]),
                      ),
                      claims: Type.Union([Type.Any({ examples: [{ foo: 'bar' }] }), Type.Null()]),
                      scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_by: Type.Union([
                        Type.String({
                          pattern: '^user_\\w{27}$',
                          examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        examples: [1716883200],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        examples: [1716883200],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            claims: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            scopes: Type.Optional(Type.Array(Type.String())),
            description: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
            subject: Type.Optional(Type.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' })),
            seconds_until_expiration: Type.Optional(
              Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2147483647 }), Type.Null()]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    describeRoute({
      operationId: 'getApiKeySecret',
      summary: 'Get an API Key Secret',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ secret: Type.String() }))),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    describeRoute({
      operationId: 'revokeApiKey',
      summary: 'Revoke an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('api_key'),
                      id: Type.String({
                        pattern: '^ak_[0-9A-Fa-f]{32}$',
                        examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Type.String({ minLength: 3, examples: ['api_key'] }),
                      subject: Type.String({
                        pattern: '^(user|org|mch)_\\w{27}$',
                        examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                          Type.Null(),
                        ]),
                      ),
                      claims: Type.Union([Type.Any({ examples: [{ foo: 'bar' }] }), Type.Null()]),
                      scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_by: Type.Union([
                        Type.String({
                          pattern: '^user_\\w{27}$',
                          examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        examples: [1716883200],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        examples: [1716883200],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ apiKeyID: Type.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { revocation_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    describeRoute({
      operationId: 'verifyApiKey',
      summary: 'Verify an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('api_key'),
                      id: Type.String({
                        pattern: '^ak_[0-9A-Fa-f]{32}$',
                        examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Type.String({ minLength: 3, examples: ['api_key'] }),
                      subject: Type.String({
                        pattern: '^(user|org|mch)_\\w{27}$',
                        examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      name: Type.String({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: Type.Optional(
                        Type.Union([
                          Type.String({ maxLength: 255, examples: ['This is my API Key'] }),
                          Type.Null(),
                        ]),
                      ),
                      claims: Type.Union([Type.Any({ examples: [{ foo: 'bar' }] }), Type.Null()]),
                      scopes: Type.Array(Type.String(), { examples: [['read', 'write']] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_by: Type.Union([
                        Type.String({
                          pattern: '^user_\\w{27}$',
                          examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        examples: [1716883200],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        examples: [1716883200],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['Bad Request'] }),
                        long_message: Type.String({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                        code: Type.String({ examples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Array(
                      Type.Object({
                        message: Type.String({ examples: ['some details about the error'] }),
                        long_message: Type.String({ examples: ['some details about the error'] }),
                        code: Type.String({ examples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ secret: Type.String() }, { additionalProperties: false })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
