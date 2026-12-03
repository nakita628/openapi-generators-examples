import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  m2m_tokens: v.array(
                    v.strictObject({
                      object: v.literal('machine_to_machine_token'),
                      id: v.pipe(
                        v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
                        v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                      ),
                      subject: v.pipe(
                        v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
                        v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      ),
                      claims: v.optional(
                        v.pipe(
                          v.nullable(v.any()),
                          v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
                        ),
                      ),
                      scopes: v.pipe(
                        v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
                        v.metadata({
                          examples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                        }),
                      ),
                      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      revocation_reason: v.pipe(
                        v.nullable(v.string()),
                        v.metadata({ examples: ['Revoked by user'] }),
                      ),
                      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      expiration: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'The timestamp for when the token will expire, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200000] }),
                      ),
                      last_used_at: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'The timestamp for when the token was last used, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200000] }),
                      ),
                      created_at: v.pipe(
                        v.number(),
                        v.description(
                          'The timestamp for when the token was created, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200000] }),
                      ),
                      updated_at: v.pipe(
                        v.number(),
                        v.description(
                          'The timestamp for when the token was last updated, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200000] }),
                      ),
                    }),
                  ),
                  total_count: v.number(),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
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
                v.strictObject({
                  object: v.literal('machine_to_machine_token'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
                    v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  claims: v.optional(
                    v.pipe(
                      v.nullable(v.any()),
                      v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
                    ),
                  ),
                  scopes: v.pipe(
                    v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
                    v.metadata({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    }),
                  ),
                  token: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description('The timestamp for when the token will expire, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the token was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description('The timestamp for when the token was created, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the token was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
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
                v.strictObject({
                  object: v.literal('machine_to_machine_token'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
                    v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  claims: v.optional(
                    v.pipe(
                      v.nullable(v.any()),
                      v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
                    ),
                  ),
                  scopes: v.pipe(
                    v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
                    v.metadata({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description('The timestamp for when the token will expire, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the token was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description('The timestamp for when the token was created, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the token was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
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
      'param',
      v.object({ m2m_token_id: v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)) }),
    ),
    validator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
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
                v.strictObject({
                  object: v.literal('machine_to_machine_token'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
                    v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  claims: v.optional(
                    v.pipe(
                      v.nullable(v.any()),
                      v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
                    ),
                  ),
                  scopes: v.pipe(
                    v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
                    v.metadata({
                      examples: [
                        ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                      ],
                    }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description('The timestamp for when the token will expire, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the token was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description('The timestamp for when the token was created, in milliseconds'),
                    v.metadata({ examples: [1716883200000] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the token was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200000] }),
                  ),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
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
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', v.strictObject({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
