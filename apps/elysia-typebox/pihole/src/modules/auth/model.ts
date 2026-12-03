import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  get_authResponse200: t.Intersect([
    t.Object({
      session: t.Object(
        {
          valid: t.Boolean({ description: 'Valid session indicator (client is authenticated)' }),
          totp: t.Boolean({ description: 'Whether 2FA (TOTP) is enabled on this Pi-hole' }),
          sid: t.Union([t.String({ description: 'Session ID' }), t.Null()]),
          csrf: t.Optional(t.Union([t.String({ description: 'CSRF token' }), t.Null()])),
          validity: t.Integer({
            maximum: 9007199254740991,
            description: 'Remaining lifetime of this session unless refreshed (seconds)',
          }),
          message: t.Union([
            t.String({ description: 'Human-readable message describing the session status' }),
            t.Null(),
          ]),
        },
        { description: 'Session object' },
      ),
    }),
    t.Unknown(),
  ]),
  get_authResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_authBody: t.Object(
    {
      password: t.Optional(
        t.String({ example: 'abcdef', description: 'Password to be used for login' }),
      ),
      totp: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 123456,
          description: 'Time-based one-time password (TOTP) token, required when 2FA is enabled',
        }),
      ),
    },
    { description: 'Password to be sent to the API' },
  ),
  add_authResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  add_authResponse400: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(t.String({ description: 'Machine-readable error type' })),
            message: t.Optional(t.String({ description: 'Human-readable error message' })),
            hint: t.Optional(
              t.Union([t.String({ description: 'Additional data (if available)' }), t.Null()]),
            ),
          }),
        ),
      },
      { description: 'Bad request' },
    ),
    t.Unknown(),
  ]),
  add_authResponse401: t.Intersect([t.Union([t.Unknown(), t.Unknown()]), t.Unknown()]),
  add_authResponse429: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(
              t.String({
                example: 'too_many_requests',
                description: 'Machine-readable error type',
              }),
            ),
            message: t.Optional(
              t.String({
                example: 'Too many requests',
                description: 'Human-readable error message',
              }),
            ),
            hint: t.Optional(
              t.Union([
                t.String({ example: null, description: 'No additional data available' }),
                t.Null(),
              ]),
            ),
          }),
        ),
      },
      { description: 'Too many requests (rate limiting)' },
    ),
    t.Unknown(),
  ]),
  delete_groupsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_groupsResponse404: t.Object({
    took: t.Optional(
      t.Number({ example: 0.003, description: 'Time in seconds it took to process the request' }),
    ),
  }),
  delete_auth_sessionParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  delete_auth_sessionResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_auth_sessionResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_auth_sessionResponse403: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_auth_sessionResponse404: t.Unknown(),
  get_auth_sessionsResponse200: t.Intersect([
    t.Object(
      {
        sessions: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.Optional(t.Number({ description: 'Session ID' })),
                current_session: t.Optional(
                  t.Boolean({ description: 'Indicator if this is the current session' }),
                ),
                valid: t.Optional(
                  t.Boolean({
                    description:
                      'Valid session indicator (existing sessions may be invalid due to timeout)',
                  }),
                ),
                tls: t.Optional(
                  t.Object(
                    {
                      login: t.Optional(
                        t.Boolean({
                          description:
                            'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                        }),
                      ),
                      mixed: t.Optional(
                        t.Boolean({
                          description:
                            'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                        }),
                      ),
                    },
                    { description: 'TLS (end-to-end encryption) information' },
                  ),
                ),
                app: t.Optional(
                  t.Boolean({
                    description:
                      'Indicator if this session was initiated using an application password',
                  }),
                ),
                cli: t.Optional(
                  t.Boolean({
                    description:
                      'Indicator if this session was initiated using the command-line interface (CLI)',
                  }),
                ),
                login_at: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Timestamp of login (seconds since epoch)',
                  }),
                ),
                last_active: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Timestamp of last activity (seconds since epoch)',
                  }),
                ),
                valid_until: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Timestamp of session expiration (seconds since epoch)',
                  }),
                ),
                remote_addr: t.Optional(t.String({ description: 'IP address of the client' })),
                user_agent: t.Optional(
                  t.Union([
                    t.String({ description: 'User agent of the client (optional)' }),
                    t.Null(),
                  ]),
                ),
                x_forwarded_for: t.Optional(
                  t.Union([
                    t.String({
                      description: 'IP address of the client (if behind a proxy, optional)',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Session object' },
            ),
            {
              example: [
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
            },
          ),
        ),
      },
      { description: 'List of all current sessions' },
    ),
    t.Unknown(),
  ]),
  get_auth_sessionsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_auth_sessionsResponse403: t.Intersect([t.Unknown(), t.Unknown()]),
  get_auth_totpResponse200: t.Intersect([
    t.Object(
      {
        totp: t.Optional(
          t.Object({
            type: t.Optional(t.String()),
            account: t.Optional(t.String()),
            issuer: t.Optional(t.String()),
            algorithm: t.Optional(t.String()),
            digits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            secret: t.Optional(t.String()),
            codes: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
          }),
        ),
      },
      { description: 'TOTP secret suggestion' },
    ),
    t.Unknown(),
  ]),
  get_auth_totpResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_appResponse200: t.Intersect([
    t.Object(
      {
        app: t.Optional(
          t.Object(
            { password: t.Optional(t.String()), hash: t.Optional(t.String()) },
            {
              example: {
                password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
              },
            },
          ),
        ),
      },
      { description: 'Application password' },
    ),
    t.Unknown(),
  ]),
  add_appResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
