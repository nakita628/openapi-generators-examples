import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineResponse2011Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const authkeyRouter = t.router({
  getAuthkey: t.procedure
    .input(type({ username: 'string', password: 'string', 'otp?': 'string' }))
    .output(InlineResponse2011Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthkey: t.procedure
    .input(type({ auth_key: 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthkey: t.procedure
    .input(type({ username: 'string', password: 'string', 'otp?': 'string' }))
    .output(InlineResponse2011Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthkey: t.procedure
    .input(type({ auth_key: 'string', 'comments?': 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
