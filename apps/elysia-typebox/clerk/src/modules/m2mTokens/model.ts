import { t, type UnwrapSchema } from 'elysia'

export const M2mTokensModel = {
  getM2MTokensQuery: t.Object({
    subject: t.String({ pattern: '^mch_\\w{27}$' }),
    revoked: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: false }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    expired: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: false }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 100, default: 10 })),
    offset: t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Number({ minimum: 0, default: 0 }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getM2MTokensResponse200: t.Object(
    {
      m2m_tokens: t.Array(
        t.Object(
          {
            object: t.Literal('machine_to_machine_token'),
            id: t.String({
              pattern: '^mt_[0-9A-Fa-f]{32}$',
              example: 'mt_f7f0ba8c3b4843ce7d85fcdd5e71853e',
            }),
            subject: t.String({
              pattern: '^mch_\\w{27}$',
              example: 'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
            }),
            claims: t.Optional(t.Unknown()),
            scopes: t.Optional(
              t.Array(t.String({ pattern: '^mch_\\w{27}$' }), {
                example: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                default: [],
              }),
            ),
            revoked: t.Boolean({ example: false }),
            revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
            expired: t.Boolean({ example: false }),
            expiration: t.Union([
              t.Number({
                example: 1716883200000,
                description: 'The timestamp for when the token will expire, in milliseconds',
              }),
              t.Null(),
            ]),
            last_used_at: t.Union([
              t.Number({
                example: 1716883200000,
                description: 'The timestamp for when the token was last used, in milliseconds',
              }),
              t.Null(),
            ]),
            created_at: t.Number({
              example: 1716883200000,
              description: 'The timestamp for when the token was created, in milliseconds',
            }),
            updated_at: t.Number({
              example: 1716883200000,
              description: 'The timestamp for when the token was last updated, in milliseconds',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      total_count: t.Number(),
    },
    { additionalProperties: false },
  ),
  getM2MTokensResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  getM2MTokensResponse403: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  getM2MTokensResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  createM2MTokenBody: t.Object(
    {
      token_format: t.Optional(t.UnionEnum(['opaque', 'jwt'], { default: 'opaque' })),
      seconds_until_expiration: t.Optional(
        t.Union([t.Number({ maximum: 2147483647, exclusiveMinimum: 0 }), t.Null()]),
      ),
      claims: t.Optional(t.Unknown()),
      min_remaining_ttl_seconds: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 240,
          description:
            "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createM2MTokenResponse201: t.Object(
    {
      object: t.Literal('machine_to_machine_token'),
      id: t.String({
        pattern: '^mt_[0-9A-Fa-f]{32}$',
        example: 'mt_f7f0ba8c3b4843ce7d85fcdd5e71853e',
      }),
      subject: t.String({ pattern: '^mch_\\w{27}$', example: 'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
      claims: t.Optional(t.Unknown()),
      scopes: t.Optional(
        t.Array(t.String({ pattern: '^mch_\\w{27}$' }), {
          example: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
          default: [],
        }),
      ),
      token: t.String({ example: 'mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX' }),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  createM2MTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  createM2MTokenResponse409: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  revokeM2MTokenParams: t.Object({ m2m_token_id: t.String({ pattern: '^mt_[0-9A-Fa-f]{32}$' }) }),
  revokeM2MTokenBody: t.Object(
    { revocation_reason: t.Optional(t.Union([t.String(), t.Null()])) },
    { additionalProperties: false },
  ),
  revokeM2MTokenResponse200: t.Object(
    {
      object: t.Literal('machine_to_machine_token'),
      id: t.String({
        pattern: '^mt_[0-9A-Fa-f]{32}$',
        example: 'mt_f7f0ba8c3b4843ce7d85fcdd5e71853e',
      }),
      subject: t.String({ pattern: '^mch_\\w{27}$', example: 'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
      claims: t.Optional(t.Unknown()),
      scopes: t.Optional(
        t.Array(t.String({ pattern: '^mch_\\w{27}$' }), {
          example: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
          default: [],
        }),
      ),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  revokeM2MTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  revokeM2MTokenResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
  verifyM2MTokenBody: t.Object({ token: t.String() }, { additionalProperties: false }),
  verifyM2MTokenResponse200: t.Object(
    {
      object: t.Literal('machine_to_machine_token'),
      id: t.String({
        pattern: '^mt_[0-9A-Fa-f]{32}$',
        example: 'mt_f7f0ba8c3b4843ce7d85fcdd5e71853e',
      }),
      subject: t.String({ pattern: '^mch_\\w{27}$', example: 'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk' }),
      claims: t.Optional(t.Unknown()),
      scopes: t.Optional(
        t.Array(t.String({ pattern: '^mch_\\w{27}$' }), {
          example: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
          default: [],
        }),
      ),
      revoked: t.Boolean({ example: false }),
      revocation_reason: t.Union([t.String({ example: 'Revoked by user' }), t.Null()]),
      expired: t.Boolean({ example: false }),
      expiration: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token will expire, in milliseconds',
        }),
        t.Null(),
      ]),
      last_used_at: t.Union([
        t.Number({
          example: 1716883200000,
          description: 'The timestamp for when the token was last used, in milliseconds',
        }),
        t.Null(),
      ]),
      created_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was created, in milliseconds',
      }),
      updated_at: t.Number({
        example: 1716883200000,
        description: 'The timestamp for when the token was last updated, in milliseconds',
      }),
    },
    { additionalProperties: false },
  ),
  verifyM2MTokenResponse400: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'Bad Request' }),
        long_message: t.String({ example: "Invalid 'url_parameter.example': Failed regex check" }),
        code: t.String({ example: 'bad_request' }),
      }),
    ),
  }),
  verifyM2MTokenResponse404: t.Object({
    errors: t.Array(
      t.Object({
        message: t.String({ example: 'some details about the error' }),
        long_message: t.String({ example: 'some details about the error' }),
        code: t.String({ example: 'some_error_code' }),
      }),
    ),
  }),
} as const

export type M2mTokensModel = {
  [k in keyof typeof M2mTokensModel]: UnwrapSchema<(typeof M2mTokensModel)[k]>
}
