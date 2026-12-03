import { t, type UnwrapSchema } from 'elysia'

export const WhoamiModel = {
  whoAmIHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
  whoAmIResponse200: t.Object(
    {
      account: t.Optional(
        t.String({
          example: 'dev',
          description: 'The account attribute of the client provided access token.',
        }),
      ),
      client_ip: t.Optional(
        t.String({
          example: '127.0.0.1',
          description:
            'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
        }),
      ),
      token_issued_at: t.Optional(
        t.String({
          example: '2017-08-04T22:27:20+00:00',
          description:
            'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
        }),
      ),
      user_agent: t.Optional(
        t.String({
          example:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
          description: 'The incoming request HTTP user agent header.',
        }),
      ),
      username: t.Optional(
        t.String({
          example: 'admin',
          description: 'The username attribute of the provided access token.',
        }),
      ),
    },
    { description: 'Information about the client making a request' },
  ),
} as const

export type WhoamiModel = { [k in keyof typeof WhoamiModel]: UnwrapSchema<(typeof WhoamiModel)[k]> }
