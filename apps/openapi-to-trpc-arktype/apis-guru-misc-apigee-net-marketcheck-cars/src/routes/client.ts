import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const clientRouter = t.router({
  getClientConfigureGet: t.procedure
    .input(type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientConfigureSet: t.procedure
    .input(type({ 'api_key?': 'string', country: "'US' | 'CA' | 'UK'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
