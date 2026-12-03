import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListSAMLProvidersRouter = t.router({
  getActionListSAMLProviders: t.procedure
    .input(type({ Action: "'ListSAMLProviders'", Version: "'2010-05-08'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSAMLProviders: t.procedure
    .input(type({ Action: "'ListSAMLProviders'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
