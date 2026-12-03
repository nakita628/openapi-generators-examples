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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      m2m_tokens: Type.Array(
                        Type.Object(
                          {
                            object: Type.Literal('machine_to_machine_token'),
                            id: Type.String({
                              pattern: '^mt_[0-9A-Fa-f]{32}$',
                              examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                            }),
                            subject: Type.String({
                              pattern: '^mch_\\w{27}$',
                              examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                            }),
                            claims: Type.Optional(
                              Type.Union([
                                Type.Any({
                                  examples: [{ important_metadata: 'Some useful data' }],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            scopes: Type.Optional(
                              Type.Array(Type.String({ pattern: '^mch_\\w{27}$' }), {
                                examples: [
                                  [
                                    'mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                                    'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em',
                                  ],
                                ],
                                default: [],
                              }),
                            ),
                            revoked: Type.Boolean({ examples: [false] }),
                            revocation_reason: Type.Union([
                              Type.String({ examples: ['Revoked by user'] }),
                              Type.Null(),
                            ]),
                            expired: Type.Boolean({ examples: [false] }),
                            expiration: Type.Union([
                              Type.Number({
                                description:
                                  'The timestamp for when the token will expire, in milliseconds',
                                examples: [1716883200000],
                              }),
                              Type.Null(),
                            ]),
                            last_used_at: Type.Union([
                              Type.Number({
                                description:
                                  'The timestamp for when the token was last used, in milliseconds',
                                examples: [1716883200000],
                              }),
                              Type.Null(),
                            ]),
                            created_at: Type.Number({
                              description:
                                'The timestamp for when the token was created, in milliseconds',
                              examples: [1716883200000],
                            }),
                            updated_at: Type.Number({
                              description:
                                'The timestamp for when the token was last updated, in milliseconds',
                              examples: [1716883200000],
                            }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      total_count: Type.Number(),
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
        '403': {
          description: '403 Forbidden',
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
          subject: Type.String({ pattern: '^mch_\\w{27}$' }),
          revoked: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
          expired: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('machine_to_machine_token'),
                      id: Type.String({
                        pattern: '^mt_[0-9A-Fa-f]{32}$',
                        examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Type.String({
                        pattern: '^mch_\\w{27}$',
                        examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Type.Optional(
                        Type.Union([
                          Type.Any({ examples: [{ important_metadata: 'Some useful data' }] }),
                          Type.Null(),
                        ]),
                      ),
                      scopes: Type.Optional(
                        Type.Array(Type.String({ pattern: '^mch_\\w{27}$' }), {
                          examples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                          default: [],
                        }),
                      ),
                      token: Type.String({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token will expire, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token was last used, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        examples: [1716883200000],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        examples: [1716883200000],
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
            token_format: Type.Optional(
              Type.Union([Type.Literal('opaque'), Type.Literal('jwt')], { default: 'opaque' }),
            ),
            seconds_until_expiration: Type.Optional(
              Type.Union([Type.Number({ exclusiveMinimum: 0, maximum: 2147483647 }), Type.Null()]),
            ),
            claims: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            min_remaining_ttl_seconds: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
                examples: [240],
              }),
            ),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('machine_to_machine_token'),
                      id: Type.String({
                        pattern: '^mt_[0-9A-Fa-f]{32}$',
                        examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Type.String({
                        pattern: '^mch_\\w{27}$',
                        examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Type.Optional(
                        Type.Union([
                          Type.Any({ examples: [{ important_metadata: 'Some useful data' }] }),
                          Type.Null(),
                        ]),
                      ),
                      scopes: Type.Optional(
                        Type.Array(Type.String({ pattern: '^mch_\\w{27}$' }), {
                          examples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                          default: [],
                        }),
                      ),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token will expire, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token was last used, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        examples: [1716883200000],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        examples: [1716883200000],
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
        Type.Object({ m2m_token_id: Type.String({ pattern: '^mt_[0-9A-Fa-f]{32}$' }) }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      object: Type.Literal('machine_to_machine_token'),
                      id: Type.String({
                        pattern: '^mt_[0-9A-Fa-f]{32}$',
                        examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'],
                      }),
                      subject: Type.String({
                        pattern: '^mch_\\w{27}$',
                        examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'],
                      }),
                      claims: Type.Optional(
                        Type.Union([
                          Type.Any({ examples: [{ important_metadata: 'Some useful data' }] }),
                          Type.Null(),
                        ]),
                      ),
                      scopes: Type.Optional(
                        Type.Array(Type.String({ pattern: '^mch_\\w{27}$' }), {
                          examples: [
                            ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em'],
                          ],
                          default: [],
                        }),
                      ),
                      revoked: Type.Boolean({ examples: [false] }),
                      revocation_reason: Type.Union([
                        Type.String({ examples: ['Revoked by user'] }),
                        Type.Null(),
                      ]),
                      expired: Type.Boolean({ examples: [false] }),
                      expiration: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token will expire, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      last_used_at: Type.Union([
                        Type.Number({
                          description:
                            'The timestamp for when the token was last used, in milliseconds',
                          examples: [1716883200000],
                        }),
                        Type.Null(),
                      ]),
                      created_at: Type.Number({
                        description:
                          'The timestamp for when the token was created, in milliseconds',
                        examples: [1716883200000],
                      }),
                      updated_at: Type.Number({
                        description:
                          'The timestamp for when the token was last updated, in milliseconds',
                        examples: [1716883200000],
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
      toStandardSchemaV1(Type.Object({ token: Type.String() }, { additionalProperties: false })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
