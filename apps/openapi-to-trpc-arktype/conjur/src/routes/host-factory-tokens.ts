import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hostFactoryTokensRouter = t.router({
  postHostFactoryTokens: t.procedure
    .output(type(type({ expiration: 'string', cidr: 'string[]', token: 'string' })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHostFactoryTokensToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
