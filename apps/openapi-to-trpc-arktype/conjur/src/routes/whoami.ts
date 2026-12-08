import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const whoamiRouter = t.router({
  getWhoami: t.procedure
    .output(
      type({
        'client_ip?': type('string').describe(
          'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
        ),
        'user_agent?': type('string').describe('The incoming request HTTP user agent header.'),
        'account?': type('string').describe(
          'The account attribute of the client provided access token.',
        ),
        'username?': type('string').describe(
          'The username attribute of the provided access token.',
        ),
        'token_issued_at?': type('string').describe(
          'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
        ),
      }).describe('Information about the client making a request'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
