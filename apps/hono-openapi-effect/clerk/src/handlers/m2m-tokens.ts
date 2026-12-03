import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      m2m_tokens: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            object: Schema.Literal('machine_to_machine_token'),
                            id: Schema.String.check(
                              Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/),
                            ).annotate({
                              jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                            }),
                            subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate(
                              { jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] },
                            ),
                            claims: Schema.optionalKey(
                              Schema.NullOr(Schema.Unknown).annotate({
                                jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                              }),
                            ),
                            scopes: Schema.Array(
                              Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)),
                            )
                              .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                              .annotate({
                                jsonSchemaExamples: [
                                  [
                                    'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                                    'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em',
                                  ],
                                ],
                              }),
                            revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            revocation_reason: Schema.NullOr(Schema.String).annotate({
                              jsonSchemaExamples: ['Revoked by user'],
                            }),
                            expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            expiration: Schema.NullOr(Schema.Number).annotate({
                              description:
                                'The timestamp for when the token will expire, in milliseconds',
                              jsonSchemaExamples: [1716883200000],
                            }),
                            last_used_at: Schema.NullOr(Schema.Number).annotate({
                              description:
                                'The timestamp for when the token was last used, in milliseconds',
                              jsonSchemaExamples: [1716883200000],
                            }),
                            created_at: Schema.Number.annotate({
                              description:
                                'The timestamp for when the token was created, in milliseconds',
                              jsonSchemaExamples: [1716883200000],
                            }),
                            updated_at: Schema.Number.annotate({
                              description:
                                'The timestamp for when the token was last updated, in milliseconds',
                              jsonSchemaExamples: [1716883200000],
                            }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'object',
                                'id',
                                'subject',
                                'claims',
                                'scopes',
                                'revoked',
                                'revocation_reason',
                                'expired',
                                'expiration',
                                'last_used_at',
                                'created_at',
                                'updated_at',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      total_count: Schema.Number,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['m2m_tokens', 'total_count'].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: '403 Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)),
          revoked: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expired: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0)),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('machine_to_machine_token'),
                      id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
                        jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Schema.optionalKey(
                        Schema.NullOr(Schema.Unknown).annotate({
                          jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                        }),
                      ),
                      scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
                        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                        .annotate({
                          jsonSchemaExamples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                        }),
                      token: Schema.String.annotate({
                        jsonSchemaExamples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'subject',
                          'claims',
                          'scopes',
                          'token',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            token_format: Schema.Literals(['opaque', 'jwt']).pipe(
              Schema.withDecodingDefault(Effect.succeed('opaque')),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            min_remaining_ttl_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
                jsonSchemaExamples: [240],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'token_format',
                'seconds_until_expiration',
                'claims',
                'min_remaining_ttl_seconds',
              ].includes(key),
            ),
          ),
        ),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('machine_to_machine_token'),
                      id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
                        jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Schema.optionalKey(
                        Schema.NullOr(Schema.Unknown).annotate({
                          jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                        }),
                      ),
                      scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
                        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                        .annotate({
                          jsonSchemaExamples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                        }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'subject',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          m2m_token_id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
          ),
        ),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('machine_to_machine_token'),
                      id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)).annotate({
                        jsonSchemaExamples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Schema.optionalKey(
                        Schema.NullOr(Schema.Unknown).annotate({
                          jsonSchemaExamples: [{ important_metadata: 'Some useful data' }],
                        }),
                      ),
                      scopes: Schema.Array(Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)))
                        .pipe(Schema.withDecodingDefault(Effect.succeed([])))
                        .annotate({
                          jsonSchemaExamples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                        }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the token was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200000],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'subject',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ token: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
