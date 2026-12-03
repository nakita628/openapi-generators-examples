import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const m2mTokensRouter = t.router({
  getM2mTokens: t.procedure
    .input(
      type({
        subject: type('string').and(/^mch_\w{27}$/),
        'revoked?': 'boolean | null',
        'expired?': 'boolean | null',
        'limit?': 'number >= 1 & number <= 100',
        'offset?': 'number >= 0 | null',
      }),
    )
    .output(
      type({
        m2m_tokens: type(
          type({
            object: "'machine_to_machine_token'",
            id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
            subject: type('string').and(/^mch_\w{27}$/),
            'claims?': 'unknown | null',
            'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
            revoked: 'boolean',
            revocation_reason: 'string | null',
            expired: 'boolean',
            expiration: type('number | null').describe(
              'The timestamp for when the token will expire, in milliseconds',
            ),
            last_used_at: type('number | null').describe(
              'The timestamp for when the token was last used, in milliseconds',
            ),
            created_at: type('number').describe(
              'The timestamp for when the token was created, in milliseconds',
            ),
            updated_at: type('number').describe(
              'The timestamp for when the token was last updated, in milliseconds',
            ),
            '+': 'reject',
          }),
        ).array(),
        total_count: 'number',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokens: t.procedure
    .input(
      type({
        'token_format?': "'opaque' | 'jwt'",
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        'claims?': 'unknown | null',
        'min_remaining_ttl_seconds?': type('number.integer >= 0').describe(
          "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        object: "'machine_to_machine_token'",
        id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
        subject: type('string').and(/^mch_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
        token: 'string',
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the token will expire, in milliseconds',
        ),
        last_used_at: type('number | null').describe(
          'The timestamp for when the token was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the token was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the token was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensM2mTokenIdRevoke: t.procedure
    .input(
      type({
        m2m_token_id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
        'revocation_reason?': 'string | null',
      }),
    )
    .output(
      type({
        object: "'machine_to_machine_token'",
        id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
        subject: type('string').and(/^mch_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the token will expire, in milliseconds',
        ),
        last_used_at: type('number | null').describe(
          'The timestamp for when the token was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the token was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the token was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postM2mTokensVerify: t.procedure
    .input(type({ token: 'string', '+': 'reject' }))
    .output(
      type({
        object: "'machine_to_machine_token'",
        id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
        subject: type('string').and(/^mch_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
        revoked: 'boolean',
        revocation_reason: 'string | null',
        expired: 'boolean',
        expiration: type('number | null').describe(
          'The timestamp for when the token will expire, in milliseconds',
        ),
        last_used_at: type('number | null').describe(
          'The timestamp for when the token was last used, in milliseconds',
        ),
        created_at: type('number').describe(
          'The timestamp for when the token was created, in milliseconds',
        ),
        updated_at: type('number').describe(
          'The timestamp for when the token was last updated, in milliseconds',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
