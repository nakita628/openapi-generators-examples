import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurityCsrfToken: t.procedure.output(type({ 'result?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSecurityLogin: t.procedure
    .input(
      type({
        'password?': type('string').describe('The password for authentication'),
        'provider?': type("'db' | 'ldap'").describe('Choose an authentication provider'),
        'refresh?': type('boolean').describe('If true a refresh token is provided also'),
        'username?': type('string').describe('The username for authentication'),
      }),
    )
    .output(type({ 'access_token?': 'string', 'refresh_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityRefresh: t.procedure
    .output(type({ 'access_token?': type('string').describe('A new refreshed access token') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
