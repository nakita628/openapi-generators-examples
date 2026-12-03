import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
} from '../components'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  putAuthenticationAppkey: t.procedure
    .input(type({ app_key: 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAppkey: t.procedure
    .input(type({ username: 'string', password: 'string', supportsYubikey: 'boolean' }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAppkey: t.procedure
    .input(type({ app_key: 'string', 'comments?': 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationAuthkey: t.procedure
    .input(
      type({
        username: 'string',
        password: 'string',
        'otp?': 'string',
        'deviceName?': 'string',
        'identifierForVendor?': 'string',
      }),
    )
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationAuthkey: t.procedure
    .input(type({ auth_key: 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticationAuthkey: t.procedure
    .input(type({ username: 'string', password: 'string', 'otp?': 'string' }))
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticationAuthkey: t.procedure
    .input(type({ auth_key: 'string', 'comments?': 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticationVerifyotp: t.procedure.input(type({ otp: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
