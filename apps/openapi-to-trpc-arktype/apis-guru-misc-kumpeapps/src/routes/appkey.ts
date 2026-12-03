import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

const t = initTRPC.create()

export const appkeyRouter = t.router({
  putAppkey: t.procedure
    .input(type({ app_key: 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppkey: t.procedure
    .input(type({ username: 'string', password: 'string', supportsYubikey: 'boolean' }))
    .output(InlineResponse201Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppkey: t.procedure
    .input(type({ app_key: 'string', 'comments?': 'string' }))
    .output(InlineResponse202Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
