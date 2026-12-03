import { t, type UnwrapSchema } from 'elysia'

export const ApiKeysModel = {
  getApiKeysQuery: t.Object({
    type: t.Optional(t.String({ minLength: 3, default: 'api_key' })),
    subject: t.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
    include_invalid: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 100, default: 10 })),
    offset: t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ minimum: 0, default: 0 }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    query: t.Optional(t.String()),
  }),
  getApiKeysResponse200: t.Object({
    data: t.Array(
      t.Object(
        {
          object: t.Literal('api_key'),
          id: t.String({
            pattern: '^ak_[0-9A-Fa-f]{32}$',
            example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
          }),
          type: t.String({ minLength: 3, example: 'api_key' }),
          subject: t.String({
            pattern: '^(user|org|mch)_\\w{27}$',
            example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
          }),
          name: t.String({ example: 'MY_SERVICE_API_KEY' }),
          description: t.Optional(
            t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
          ),
          claims: t.Unknown(),
          scopes: t.Array(t.String(), { example: ['read', 'write'] }),
          revoked: t.Boolean({ example: false }),
          revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
          expired: t.Boolean({ example: false }),
          expiration: t.Union([
            t.Number({
              example: 1716883200,
              description: 'The timestamp for when the API key will expire, in milliseconds',
            }),
            t.Null(),
          ]),
          created_by: t.Union([
            t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
            t.Null(),
          ]),
          last_used_at: t.Union([
            t.Number({
              example: 1716883200,
              description: 'The timestamp for when the API key was last used, in milliseconds',
            }),
            t.Null(),
          ]),
          created_at: t.Number({
            example: 1716883200,
            description: 'The timestamp for when the API key was created, in milliseconds',
          }),
          updated_at: t.Number({
            example: 1716883200,
            description: 'The timestamp for when the API key was last updated, in milliseconds',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    total_count: t.Number(),
  }),
  getApiKeysResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  getApiKeysResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  createApiKeyBody: t.Object(
    {
      type: t.Optional(t.String({ minLength: 3, maxLength: 25, default: 'api_key' })),
      name: t.String({ pattern: '^(\\S(.*\\S)?)?$', minLength: 3 }),
      description: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
      subject: t.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' }),
      claims: t.Optional(t.Unknown()),
      scopes: t.Optional(t.Array(t.String(), { default: [] })),
      created_by: t.Optional(t.Union([t.String({ pattern: '^user_\\w{27}$' }), t.Null()])),
      seconds_until_expiration: t.Optional(
        t.Union([t.Number({ maximum: 2147483647, exclusiveMinimum: 0 }), t.Null()]),
      ),
    },
    { additionalProperties: false },
  ),
  createApiKeyResponse200: t.Object(
    {
      object: t.Literal('api_key'),
      id: t.String({
        pattern: '^ak_[0-9A-Fa-f]{32}$',
        example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
      }),
      type: t.String({ minLength: 3, example: 'api_key' }),
      subject: t.String({
        pattern: '^(user|org|mch)_\\w{27}$',
        example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      name: t.String({ example: 'MY_SERVICE_API_KEY' }),
      description: t.Optional(
        t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
      ),
      claims: t.Unknown(),
      scopes: t.Array(t.String(), { example: ['read', 'write'] }),
      secret: t.String({ example: 'ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX' }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      created_by: t.Union([
        t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  createApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  createApiKeyResponse409: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  getApiKeyParams: t.Object({ apiKeyID: t.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }) }),
  getApiKeyResponse200: t.Object(
    {
      object: t.Literal('api_key'),
      id: t.String({
        pattern: '^ak_[0-9A-Fa-f]{32}$',
        example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
      }),
      type: t.String({ minLength: 3, example: 'api_key' }),
      subject: t.String({
        pattern: '^(user|org|mch)_\\w{27}$',
        example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      name: t.String({ example: 'MY_SERVICE_API_KEY' }),
      description: t.Optional(
        t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
      ),
      claims: t.Unknown(),
      scopes: t.Array(t.String(), { example: ['read', 'write'] }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      created_by: t.Union([
        t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  getApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  getApiKeyResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  deleteApiKeyParams: t.Object({
    apiKeyID: t.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }),
  }),
  deleteApiKeyResponse200: t.Object({
    id: t.String({ example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992' }),
    object: t.Literal('api_key'),
    deleted: t.Literal(true),
  }),
  deleteApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  deleteApiKeyResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  updateApiKeyParams: t.Object({
    apiKeyID: t.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }),
  }),
  updateApiKeyBody: t.Object(
    {
      claims: t.Optional(t.Unknown()),
      scopes: t.Optional(t.Array(t.String())),
      description: t.Optional(t.Union([t.String({ maxLength: 255 }), t.Null()])),
      subject: t.Optional(t.String({ pattern: '^(user|org|mch|scim)_\\w{27}$' })),
      seconds_until_expiration: t.Optional(
        t.Union([t.Number({ maximum: 2147483647, exclusiveMinimum: 0 }), t.Null()]),
      ),
    },
    { additionalProperties: false },
  ),
  updateApiKeyResponse200: t.Object(
    {
      object: t.Literal('api_key'),
      id: t.String({
        pattern: '^ak_[0-9A-Fa-f]{32}$',
        example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
      }),
      type: t.String({ minLength: 3, example: 'api_key' }),
      subject: t.String({
        pattern: '^(user|org|mch)_\\w{27}$',
        example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      name: t.String({ example: 'MY_SERVICE_API_KEY' }),
      description: t.Optional(
        t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
      ),
      claims: t.Unknown(),
      scopes: t.Array(t.String(), { example: ['read', 'write'] }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      created_by: t.Union([
        t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  updateApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  updateApiKeyResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  getApiKeySecretParams: t.Object({
    apiKeyID: t.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }),
  }),
  getApiKeySecretResponse200: t.Object({ secret: t.String() }),
  getApiKeySecretResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  getApiKeySecretResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  revokeApiKeyParams: t.Object({
    apiKeyID: t.String({ pattern: '^(ak|api_key)_[0-9A-Fa-f]{32}$' }),
  }),
  revokeApiKeyBody: t.Object(
    { revocation_reason: t.Optional(t.Union([t.String(), t.Null()])) },
    { additionalProperties: false },
  ),
  revokeApiKeyResponse200: t.Object(
    {
      object: t.Literal('api_key'),
      id: t.String({
        pattern: '^ak_[0-9A-Fa-f]{32}$',
        example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
      }),
      type: t.String({ minLength: 3, example: 'api_key' }),
      subject: t.String({
        pattern: '^(user|org|mch)_\\w{27}$',
        example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      name: t.String({ example: 'MY_SERVICE_API_KEY' }),
      description: t.Optional(
        t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
      ),
      claims: t.Unknown(),
      scopes: t.Array(t.String(), { example: ['read', 'write'] }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      created_by: t.Union([
        t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  revokeApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  revokeApiKeyResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  verifyApiKeyBody: t.Object({ secret: t.String() }, { additionalProperties: false }),
  verifyApiKeyResponse200: t.Object(
    {
      object: t.Literal('api_key'),
      id: t.String({
        pattern: '^ak_[0-9A-Fa-f]{32}$',
        example: 'ak_3beecc9c60adb5f9b850e91a8ee1e992',
      }),
      type: t.String({ minLength: 3, example: 'api_key' }),
      subject: t.String({
        pattern: '^(user|org|mch)_\\w{27}$',
        example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
      }),
      name: t.String({ example: 'MY_SERVICE_API_KEY' }),
      description: t.Optional(
        t.Union([t.String({ maxLength: 255, example: 'This is my API Key' }), t.Null()]),
      ),
      claims: t.Unknown(),
      scopes: t.Array(t.String(), { example: ['read', 'write'] }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      created_by: t.Union([
        t.String({ pattern: '^user_\\w{27}$', example: 'user_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200,
          description: 'The timestamp for when the API key was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200,
        description: 'The timestamp for when the API key was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  verifyApiKeyResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  verifyApiKeyResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
