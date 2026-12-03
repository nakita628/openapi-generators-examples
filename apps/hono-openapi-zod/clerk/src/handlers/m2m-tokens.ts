import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const m2mTokensHandler = new Hono()
  .get(
    '/m2m_tokens',
    describeRoute({
      operationId: 'getM2MTokens',
      summary: 'Get M2M Tokens',
      description:
        'Fetches M2M tokens for a specific machine.\n\nOnly tokens created with the opaque token format are returned by this endpoint. JWT-format M2M tokens are stateless and are not stored.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When fetching M2M tokens with a Machine Secret Key, only tokens associated with the authenticated machine can be retrieved.\n- When fetching M2M tokens with a Clerk Secret Key, tokens for any machine in the instance can be retrieved.',
      tags: ['M2M Tokens'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  m2m_tokens: z.array(
                    z.strictObject({
                      object: z.literal('machine_to_machine_token'),
                      id: z
                        .string()
                        .regex(/^mt_[0-9A-Fa-f]{32}$/)
                        .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                      subject: z
                        .string()
                        .regex(/^mch_\w{27}$/)
                        .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      claims: z
                        .any()
                        .nullable()
                        .meta({ examples: [{ important_metadata: 'Some useful data' }] })
                        .exactOptional(),
                      scopes: z
                        .array(z.string().regex(/^mch_\w{27}$/))
                        .default([])
                        .meta({
                          examples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                        })
                        .exactOptional(),
                      revoked: z.boolean().meta({ examples: [false] }),
                      revocation_reason: z
                        .string()
                        .nullable()
                        .meta({ examples: ['Revoked by user'] }),
                      expired: z.boolean().meta({ examples: [false] }),
                      expiration: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The timestamp for when the token will expire, in milliseconds',
                          examples: [1716883200000],
                        }),
                      last_used_at: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The timestamp for when the token was last used, in milliseconds',
                          examples: [1716883200000],
                        }),
                      created_at: z
                        .number()
                        .meta({
                          description:
                            'The timestamp for when the token was created, in milliseconds',
                          examples: [1716883200000],
                        }),
                      updated_at: z
                        .number()
                        .meta({
                          description:
                            'The timestamp for when the token was last updated, in milliseconds',
                          examples: [1716883200000],
                        }),
                    }),
                  ),
                  total_count: z.number(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'createM2MToken',
      summary: 'Create a M2M Token',
      description: 'Creates a new M2M Token. Must be authenticated via a Machine Secret Key.',
      tags: ['M2M Tokens'],
      responses: {
        '201': {
          description: '201 Created',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  object: z.literal('machine_to_machine_token'),
                  id: z
                    .string()
                    .regex(/^mt_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  subject: z
                    .string()
                    .regex(/^mch_\w{27}$/)
                    .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ important_metadata: 'Some useful data' }] })
                    .exactOptional(),
                  scopes: z
                    .array(z.string().regex(/^mch_\w{27}$/))
                    .default([])
                    .meta({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    })
                    .exactOptional(),
                  token: z.string().meta({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description: 'The timestamp for when the token will expire, in milliseconds',
                      examples: [1716883200000],
                    }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the token was last used, in milliseconds',
                      examples: [1716883200000],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description: 'The timestamp for when the token was created, in milliseconds',
                      examples: [1716883200000],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the token was last updated, in milliseconds',
                      examples: [1716883200000],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'revokeM2MToken',
      summary: 'Revoke a M2M Token',
      description:
        'Revokes a M2M Token.\n\nThis endpoint only revokes stored opaque-format M2M tokens. JWT-format M2M tokens are stateless and cannot be revoked.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When revoking a M2M Token with a Machine Secret Key, the token must managed by the Machine associated with the Machine Secret Key.\n- When revoking a M2M Token with a Clerk Secret Key, any token on the Instance can be revoked.',
      tags: ['M2M Tokens'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  object: z.literal('machine_to_machine_token'),
                  id: z
                    .string()
                    .regex(/^mt_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  subject: z
                    .string()
                    .regex(/^mch_\w{27}$/)
                    .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ important_metadata: 'Some useful data' }] })
                    .exactOptional(),
                  scopes: z
                    .array(z.string().regex(/^mch_\w{27}$/))
                    .default([])
                    .meta({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    })
                    .exactOptional(),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description: 'The timestamp for when the token will expire, in milliseconds',
                      examples: [1716883200000],
                    }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the token was last used, in milliseconds',
                      examples: [1716883200000],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description: 'The timestamp for when the token was created, in milliseconds',
                      examples: [1716883200000],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the token was last updated, in milliseconds',
                      examples: [1716883200000],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ m2m_token_id: z.string().regex(/^mt_[0-9A-Fa-f]{32}$/) })),
    validator('json', z.strictObject({ revocation_reason: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens/verify',
    describeRoute({
      operationId: 'verifyM2MToken',
      summary: 'Verify a M2M Token',
      description:
        'Verifies a M2M Token.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When verifying a M2M Token with a Machine Secret Key, the token must be granted access to the Machine associated with the Machine Secret Key.\n- When verifying a M2M Token with a Clerk Secret Key, any token on the Instance can be verified.',
      tags: ['M2M Tokens'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  object: z.literal('machine_to_machine_token'),
                  id: z
                    .string()
                    .regex(/^mt_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  subject: z
                    .string()
                    .regex(/^mch_\w{27}$/)
                    .meta({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ important_metadata: 'Some useful data' }] })
                    .exactOptional(),
                  scopes: z
                    .array(z.string().regex(/^mch_\w{27}$/))
                    .default([])
                    .meta({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    })
                    .exactOptional(),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description: 'The timestamp for when the token will expire, in milliseconds',
                      examples: [1716883200000],
                    }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the token was last used, in milliseconds',
                      examples: [1716883200000],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description: 'The timestamp for when the token was created, in milliseconds',
                      examples: [1716883200000],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the token was last updated, in milliseconds',
                      examples: [1716883200000],
                    }),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', z.strictObject({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
