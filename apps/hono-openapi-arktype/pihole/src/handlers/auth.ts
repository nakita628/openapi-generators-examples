import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({
                    session: type({
                      valid: type('boolean').describe(
                        'Valid session indicator (client is authenticated)',
                      ),
                      totp: type('boolean').describe(
                        'Whether 2FA (TOTP) is enabled on this Pi-hole',
                      ),
                      sid: type('string | null').describe('Session ID'),
                      'csrf?': type('string | null').describe('CSRF token'),
                      validity: type('number.integer').describe(
                        'Remaining lifetime of this session unless refreshed (seconds)',
                      ),
                      message: type('string | null').describe(
                        'Human-readable message describing the session status',
                      ),
                    }).describe('Session object'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('Additional data (if available)'),
                    }),
                  }).describe('Bad request'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type(Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0).or(
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('No additional data available'),
                    }),
                  }).describe('Too many requests (rate limiting)'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
      type({
        'password?': type('string').describe('Password to be used for login'),
        'totp?': type('number.integer').describe(
          'Time-based one-time password (TOTP) token, required when 2FA is enabled',
        ),
      }).describe('Password to be sent to the API'),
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
                type(Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type({
                  'took?': type('number').describe(
                    'Time in seconds it took to process the request',
                  ),
                }),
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
                type(Paths1authPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
                type(
                  type({
                    'sessions?': type(
                      type({
                        'id?': type('number').describe('Session ID'),
                        'current_session?': type('boolean').describe(
                          'Indicator if this is the current session',
                        ),
                        'valid?': type('boolean').describe(
                          'Valid session indicator (existing sessions may be invalid due to timeout)',
                        ),
                        'tls?': type({
                          'login?': type('boolean').describe(
                            'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                          ),
                          'mixed?': type('boolean').describe(
                            'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                          ),
                        }).describe('TLS (end-to-end encryption) information'),
                        'app?': type('boolean').describe(
                          'Indicator if this session was initiated using an application password',
                        ),
                        'cli?': type('boolean').describe(
                          'Indicator if this session was initiated using the command-line interface (CLI)',
                        ),
                        'login_at?': type('number.integer').describe(
                          'Timestamp of login (seconds since epoch)',
                        ),
                        'last_active?': type('number.integer').describe(
                          'Timestamp of last activity (seconds since epoch)',
                        ),
                        'valid_until?': type('number.integer').describe(
                          'Timestamp of session expiration (seconds since epoch)',
                        ),
                        'remote_addr?': type('string').describe('IP address of the client'),
                        'user_agent?': type('string | null').describe(
                          'User agent of the client (optional)',
                        ),
                        'x_forwarded_for?': type('string | null').describe(
                          'IP address of the client (if behind a proxy, optional)',
                        ),
                      }).describe('Session object'),
                    ).array(),
                  }).describe('List of all current sessions'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(
                  type({
                    'totp?': type({
                      'type?': 'string',
                      'account?': 'string',
                      'issuer?': 'string',
                      'algorithm?': 'string',
                      'digits?': 'number.integer',
                      'period?': 'number.integer',
                      'offset?': 'number.integer',
                      'secret?': 'string',
                      'codes?': 'number.integer[]',
                    }),
                  }).describe('TOTP secret suggestion'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(
                  type({ 'app?': type({ 'password?': 'string', 'hash?': 'string' }) }).describe(
                    'Application password',
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
