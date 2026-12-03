import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const m2mTokensHandler = new Hono()
  .get(
    '/m2m_tokens',
    sValidator(
      'query',
      z.object({
        subject: z.string().regex(/^mch_\w{27}$/),
        revoked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(false),
          )
          .exactOptional(),
        expired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().default(false),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0),
              )
              .nullable()
              .default(0),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens',
    sValidator(
      'json',
      z.strictObject({
        token_format: z.enum(['opaque', 'jwt']).default('opaque').exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
        claims: z.any().nullable().exactOptional(),
        min_remaining_ttl_seconds: z
          .int()
          .min(0)
          .meta({
            description:
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            examples: [240],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens/:m2m_token_id/revoke',
    sValidator('param', z.object({ m2m_token_id: z.string().regex(/^mt_[0-9A-Fa-f]{32}$/) })),
    sValidator(
      'json',
      z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/m2m_tokens/verify', sValidator('json', z.strictObject({ token: z.string() })), (c) => { throw new Error('Not implemented') })
