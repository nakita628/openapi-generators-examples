import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const m2mTokensHandler = new Hono()
  .get(
    '/m2m_tokens',
    sValidator(
      'query',
      v.object({
        subject: v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
        revoked: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          'false',
        ),
        expired: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                ),
              ),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens',
    sValidator(
      'json',
      v.strictObject({
        token_format: v.optional(v.picklist(['opaque', 'jwt']), 'opaque'),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
        claims: v.optional(v.nullable(v.any())),
        min_remaining_ttl_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            ),
            v.metadata({ examples: [240] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens/:m2m_token_id/revoke',
    sValidator(
      'param',
      v.object({ m2m_token_id: v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)) }),
    ),
    sValidator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/m2m_tokens/verify', sValidator('json', v.strictObject({ token: v.string() })), (c) => { throw new Error('Not implemented') })
