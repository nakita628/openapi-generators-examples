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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      session: Type.Object(
                        {
                          valid: Type.Boolean({
                            description: 'Valid session indicator (client is authenticated)',
                          }),
                          totp: Type.Boolean({
                            description: 'Whether 2FA (TOTP) is enabled on this Pi-hole',
                          }),
                          sid: Type.Union([
                            Type.String({ description: 'Session ID' }),
                            Type.Null(),
                          ]),
                          csrf: Type.Optional(
                            Type.Union([Type.String({ description: 'CSRF token' }), Type.Null()]),
                          ),
                          validity: Type.Integer({
                            description:
                              'Remaining lifetime of this session unless refreshed (seconds)',
                          }),
                          message: Type.Union([
                            Type.String({
                              description: 'Human-readable message describing the session status',
                            }),
                            Type.Null(),
                          ]),
                        },
                        { description: 'Session object' },
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        error: Type.Optional(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({ description: 'Machine-readable error type' }),
                            ),
                            message: Type.Optional(
                              Type.String({ description: 'Human-readable error message' }),
                            ),
                            hint: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Additional data (if available)' }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      },
                      { description: 'Bad request' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Union([
                      Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                      Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    ]),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        error: Type.Optional(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                description: 'Machine-readable error type',
                                examples: ['too_many_requests'],
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({
                                description: 'Human-readable error message',
                                examples: ['Too many requests'],
                              }),
                            ),
                            hint: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'No additional data available',
                                  examples: [null],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      },
                      { description: 'Too many requests (rate limiting)' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
      toStandardSchemaV1(
        Type.Object(
          {
            password: Type.Optional(
              Type.String({ description: 'Password to be used for login', examples: ['abcdef'] }),
            ),
            totp: Type.Optional(
              Type.Integer({
                description:
                  'Time-based one-time password (TOTP) token, required when 2FA is enabled',
                examples: [123456],
              }),
            ),
          },
          { description: 'Password to be sent to the API' },
        ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    took: Type.Optional(
                      Type.Number({
                        description: 'Time in seconds it took to process the request',
                        examples: [0.003],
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1authPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        sessions: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                id: Type.Optional(Type.Number({ description: 'Session ID' })),
                                current_session: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicator if this is the current session',
                                  }),
                                ),
                                valid: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Valid session indicator (existing sessions may be invalid due to timeout)',
                                  }),
                                ),
                                tls: Type.Optional(
                                  Type.Object(
                                    {
                                      login: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                                        }),
                                      ),
                                      mixed: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                                        }),
                                      ),
                                    },
                                    { description: 'TLS (end-to-end encryption) information' },
                                  ),
                                ),
                                app: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicator if this session was initiated using an application password',
                                  }),
                                ),
                                cli: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicator if this session was initiated using the command-line interface (CLI)',
                                  }),
                                ),
                                login_at: Type.Optional(
                                  Type.Integer({
                                    description: 'Timestamp of login (seconds since epoch)',
                                  }),
                                ),
                                last_active: Type.Optional(
                                  Type.Integer({
                                    description: 'Timestamp of last activity (seconds since epoch)',
                                  }),
                                ),
                                valid_until: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Timestamp of session expiration (seconds since epoch)',
                                  }),
                                ),
                                remote_addr: Type.Optional(
                                  Type.String({ description: 'IP address of the client' }),
                                ),
                                user_agent: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'User agent of the client (optional)',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                x_forwarded_for: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'IP address of the client (if behind a proxy, optional)',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Session object' },
                            ),
                            {
                              examples: [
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
                            },
                          ),
                        ),
                      },
                      { description: 'List of all current sessions' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        totp: Type.Optional(
                          Type.Object({
                            type: Type.Optional(Type.String()),
                            account: Type.Optional(Type.String()),
                            issuer: Type.Optional(Type.String()),
                            algorithm: Type.Optional(Type.String()),
                            digits: Type.Optional(Type.Integer()),
                            period: Type.Optional(Type.Integer()),
                            offset: Type.Optional(Type.Integer()),
                            secret: Type.Optional(Type.String()),
                            codes: Type.Optional(Type.Array(Type.Integer())),
                          }),
                        ),
                      },
                      { description: 'TOTP secret suggestion' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        app: Type.Optional(
                          Type.Object(
                            {
                              password: Type.Optional(Type.String()),
                              hash: Type.Optional(Type.String()),
                            },
                            {
                              examples: [
                                {
                                  password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                                  hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
                                },
                              ],
                            },
                          ),
                        ),
                      },
                      { description: 'Application password' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
