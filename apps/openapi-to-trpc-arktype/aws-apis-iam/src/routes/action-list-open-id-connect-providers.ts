import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListOpenIDConnectProvidersRouter = t.router({
  getActionListOpenIDConnectProviders: t.procedure
    .input(type({ Action: "'ListOpenIDConnectProviders'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListOpenIDConnectProviders: t.procedure
    .input(type({ Action: "'ListOpenIDConnectProviders'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
