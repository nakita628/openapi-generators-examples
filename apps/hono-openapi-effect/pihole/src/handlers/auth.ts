import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const authHandler = new Hono()
  .get(
    '/auth',
    describeRoute({
      summary: 'Check if authentication is required',
      tags: ['Authentication'],
      operationId: 'get_auth',
      security: [
        {},
        { query_sid: [] },
        { cookie_sid: [] },
        { header_sid: [] },
        { x_header_sid: [] },
      ],
      description:
        'The API may chose to reply with a valid session if no authentication is needed for this server.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      session: Schema.Struct({
                        valid: Schema.Boolean.annotate({
                          description: 'Valid session indicator (client is authenticated)',
                        }),
                        totp: Schema.Boolean.annotate({
                          description: 'Whether 2FA (TOTP) is enabled on this Pi-hole',
                        }),
                        sid: Schema.NullOr(Schema.String).annotate({ description: 'Session ID' }),
                        csrf: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({ description: 'CSRF token' }),
                        ),
                        validity: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Remaining lifetime of this session unless refreshed (seconds)',
                        }),
                        message: Schema.NullOr(Schema.String).annotate({
                          description: 'Human-readable message describing the session status',
                        }),
                      }).annotate({ description: 'Session object' }),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                auth_okay: {
                  summary: 'Session valid',
                  value: {
                    session: {
                      valid: true,
                      totp: false,
                      sid: null,
                      csrf: null,
                      validity: 300,
                      message: null,
                    },
                    took: 0.003,
                  },
                },
                no_login_required: {
                  summary: 'No login required for this client',
                  value: {
                    session: {
                      valid: true,
                      totp: false,
                      sid: null,
                      csrf: null,
                      validity: -1,
                      message: 'no auth for local user',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                login_required: {
                  summary: 'Login required, 2FA disabled',
                  value: {
                    session: {
                      valid: false,
                      totp: false,
                      sid: null,
                      csrf: null,
                      validity: -1,
                      message: 'password incorrect',
                    },
                    took: 0.003,
                  },
                },
                login_required_2fa: {
                  summary: 'Login required, 2FA enabled',
                  value: {
                    session: {
                      valid: false,
                      totp: true,
                      sid: null,
                      csrf: null,
                      validity: -1,
                      message: 'password incorrect',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth',
    describeRoute({
      summary: 'Submit password for login',
      tags: ['Authentication'],
      operationId: 'add_auth',
      security: [],
      description:
        "Authenticate using a password. The password isn't stored in the session nor used to create the session token. Instead, the session token is produced using a cryptographically secure random number generator. A CSRF token is utilized to guard against CSRF attacks and is necessary when using Cookie-based authentication. However, it's not needed with other authentication methods.\n\nBoth the Session ID (SID) and CSRF token remain valid for the session's duration. The session can be extended before its expiration by performing any authenticated action. By default, the session lasts for 30 minutes. It can be invalidated by either logging out or deleting the session. Additionally, the session becomes invalid when the password is altered or a new application password is created.\n\nIf two-factor authentication (2FA) is activated, the Time-based One-Time Password (TOTP) token must be included in the request body. Be aware that the TOTP token, generated by your authenticator app, is only valid for 30 seconds. If the TOTP token is missing, invalid, or has been used previously, the login attempt will be unsuccessful.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                login_okay: {
                  summary: 'Login successful',
                  value: {
                    session: {
                      valid: true,
                      totp: false,
                      sid: 'vFA+EP4MQ5JJvJg+3Q2Jnw=',
                      csrf: 'Ux87YTIiMOf/GKCefVIOMw=',
                      validity: 300,
                      message: 'correct password',
                    },
                    took: 0.003,
                  },
                },
                no_login_required: {
                  $ref: '#/paths/~1auth/get/responses/200/content/application~1json/examples/no_login_required',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      error: Schema.optionalKey(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Machine-readable error type' }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Human-readable error message' }),
                          ),
                          hint: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Additional data (if available)',
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'Bad request' })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                no_payload: {
                  summary: 'Bad request (no valid JSON payload)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'No valid JSON payload found',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_password: {
                  summary: 'Bad request (no password)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'No password found in JSON payload',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                password_inval: {
                  summary: 'Bad request (password is not a string)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: "Field password has to be of type 'string'",
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                totp_missing: {
                  summary: 'Bad request (2FA token missing)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'No 2FA token found in JSON payload',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Unauthorized. A wrong password is answered with the session object (`valid` is `false`), only a rejected 2FA token is answered with an error object.\n',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Union([
                      Schema.suspend(
                        () => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                      ),
                      Schema.suspend(
                        () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                      ),
                    ])
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                login_required: {
                  $ref: '#/paths/~1auth/get/responses/401/content/application~1json/examples/login_required',
                },
                login_required_2fa: {
                  $ref: '#/paths/~1auth/get/responses/401/content/application~1json/examples/login_required_2fa',
                },
                totp_invalid: {
                  summary: '2FA token invalid',
                  value: {
                    error: { key: 'unauthorized', message: 'Invalid 2FA token', hint: null },
                    took: 0.003,
                  },
                },
                totp_reused: {
                  summary: '2FA token reused',
                  value: {
                    error: {
                      key: 'unauthorized',
                      message: 'Reused 2FA token',
                      hint: 'wait for new token',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '429': {
          description: 'Too Many Requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      error: Schema.optionalKey(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Machine-readable error type',
                              jsonSchemaExamples: ['too_many_requests'],
                            }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Human-readable error message',
                              jsonSchemaExamples: ['Too many requests'],
                            }),
                          ),
                          hint: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'No additional data available',
                              jsonSchemaExamples: [null],
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'Too many requests (rate limiting)' })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                rate_limit: {
                  summary: 'Rate limit exceeded',
                  value: {
                    error: {
                      key: 'rate_limiting',
                      message: 'Rate-limiting login attempts',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_seats: {
                  summary: 'No free API seats available',
                  value: {
                    error: {
                      key: 'api_seats_exceeded',
                      message: 'API seats exceeded',
                      hint: 'increase webserver.api.max_sessions',
                    },
                    took: 0.003,
                  },
                },
                totp_rate_limit: {
                  summary: '2FA token requested too soon',
                  value: {
                    error: {
                      key: 'rate_limiting',
                      message: 'Rate-limiting 2FA token requests, try again later',
                      hint: null,
                    },
                    took: 0.001,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password to be used for login',
              jsonSchemaExamples: ['abcdef'],
            }),
          ),
          totp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Time-based one-time password (TOTP) token, required when 2FA is enabled',
              jsonSchemaExamples: [123456],
            }),
          ),
        }).annotate({ description: 'Password to be sent to the API' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth',
    describeRoute({
      summary: 'Delete session',
      tags: ['Authentication'],
      operationId: 'delete_groups',
      description:
        'This endpoint can be used to delete the current session. It will\ninvalidate the session token and the CSRF token. The session can be\nextended before its expiration by performing any authenticated action.\nBy default, the session lasts for 30 minutes. It can be invalidated by\neither logging out or deleting the session. Additionally, the session\nbecomes invalid when the password is altered or a new application\npassword is created.\n\nYou can also delete a session by its ID using the `DELETE /auth/session/{id}` endpoint.\n\nNote that you cannot delete the current session if you have not\nauthenticated (e.g., no password has been set on your Pi-hole).\n',
      responses: {
        '204': { description: 'No Content (deleted)' },
        '401': {
          description: 'Unauthorized (not authenticated, the session object is returned)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                login_failed: {
                  summary: 'Login failed',
                  value: {
                    session: {
                      valid: false,
                      totp: false,
                      sid: null,
                      csrf: null,
                      validity: -1,
                      message: 'no SID provided',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found (no session active)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    took: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Time in seconds it took to process the request',
                        jsonSchemaExamples: [0.003],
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/session/:id',
    describeRoute({
      summary: 'Delete session by ID',
      tags: ['Authentication'],
      operationId: 'delete_auth_session',
      description: 'Using this endpoint, a session can be deleted by its ID.\n',
      responses: {
        '204': { description: 'No Content (deleted)' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1authPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                missing_session_id: {
                  summary: 'Bad request (missing session ID)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Missing or invalid session ID',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                session_id_oob: {
                  $ref: '#/paths/~1auth/post/responses/400/content/application~1json/examples/no_password',
                },
                session_not_in_use: {
                  summary: 'Bad request (session not in use)',
                  value: {
                    error: { key: 'bad_request', message: 'Session ID not in use', hint: null },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden (app session without `webserver.api.app_sudo`, or CLI session)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                limited_session: {
                  summary: 'Forbidden (limited session)',
                  value: {
                    error: {
                      key: 'forbidden',
                      message: 'Unable to delete session',
                      hint: 'App sessions without webserver.api.app_sudo and CLI sessions cannot delete sessions',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found (session not found)',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/sessions',
    describeRoute({
      summary: 'List of all current sessions',
      tags: ['Authentication'],
      operationId: 'get_auth_sessions',
      description:
        'List of all current sessions including their validity and further information about the client such as the IP address and user agent.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      sessions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Session ID' }),
                            ),
                            current_session: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicator if this is the current session',
                              }),
                            ),
                            valid: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Valid session indicator (existing sessions may be invalid due to timeout)',
                              }),
                            ),
                            tls: Schema.optionalKey(
                              Schema.Struct({
                                login: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                                  }),
                                ),
                                mixed: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                                  }),
                                ),
                              }).annotate({
                                description: 'TLS (end-to-end encryption) information',
                              }),
                            ),
                            app: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Indicator if this session was initiated using an application password',
                              }),
                            ),
                            cli: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Indicator if this session was initiated using the command-line interface (CLI)',
                              }),
                            ),
                            login_at: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Timestamp of login (seconds since epoch)',
                              }),
                            ),
                            last_active: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Timestamp of last activity (seconds since epoch)',
                              }),
                            ),
                            valid_until: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Timestamp of session expiration (seconds since epoch)',
                              }),
                            ),
                            remote_addr: Schema.optionalKey(
                              Schema.String.annotate({ description: 'IP address of the client' }),
                            ),
                            user_agent: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'User agent of the client (optional)',
                              }),
                            ),
                            x_forwarded_for: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'IP address of the client (if behind a proxy, optional)',
                              }),
                            ),
                          }).annotate({ description: 'Session object' }),
                        ).annotate({
                          jsonSchemaExamples: [
                            [
                              {
                                id: 1,
                                current_session: true,
                                valid: true,
                                tls: { login: true, mixed: false },
                                app: false,
                                cli: false,
                                login_at: 1580000000,
                                last_active: 1580000000,
                                valid_until: 1580000300,
                                remote_addr: '192.168.0.34',
                                user_agent:
                                  'Mozilla/5.0 (X11; Linux x86_64; rv:107.0) Gecko/20100101 Firefox/107.0',
                                x_forwarded_for: null,
                              },
                            ],
                          ],
                        }),
                      ),
                    }).annotate({ description: 'List of all current sessions' })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden (app session without `webserver.api.app_sudo`, or CLI session)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: {
                limited_session: {
                  summary: 'Forbidden (limited session)',
                  value: {
                    error: {
                      key: 'forbidden',
                      message: 'Unable to list sessions',
                      hint: 'App sessions without webserver.api.app_sudo and CLI sessions cannot list sessions',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/totp',
    describeRoute({
      summary: 'Suggest new TOTP credentials',
      tags: ['Authentication'],
      operationId: 'get_auth_totp',
      description: 'Suggest new TOTP credentials for two-factor authentication (2FA)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      totp: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          account: Schema.optionalKey(Schema.String),
                          issuer: Schema.optionalKey(Schema.String),
                          algorithm: Schema.optionalKey(Schema.String),
                          digits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          secret: Schema.optionalKey(Schema.String),
                          codes: Schema.optionalKey(
                            Schema.Array(Schema.Number.check(Schema.isInt())),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'TOTP secret suggestion' })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/app',
    describeRoute({
      summary: 'Create new application password',
      tags: ['Authentication'],
      operationId: 'add_app',
      description:
        'Create a new application password. The generated password is shown only once and cannot be retrieved later - make sure to store it in a safe place. The application password can be used to authenticate against the API instead of the regular password.\nIt does not require 2FA verification. Generating a new application password will invalidate all currently active sessions.\n\nNote that this endpoint only generates an application password accompanied by its hash. To make this new password effective, the returned `hash` has to be set as `webserver.api.app_password` in the Pi-hole configuration in a follow-up step. This can be done in various ways, e.g. via the API (`PATCH /api/config/webserver/api/app_pwhash`), the graphical web interface (Settings -> All Settings) or by editing the configuration file directly.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      app: Schema.optionalKey(
                        Schema.Struct({
                          password: Schema.optionalKey(Schema.String),
                          hash: Schema.optionalKey(Schema.String),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                              hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
                            },
                          ],
                        }),
                      ),
                    }).annotate({ description: 'Application password' })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
