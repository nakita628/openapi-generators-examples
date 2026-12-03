import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  postActionAddPermission: t.procedure
    .input(type({ Action: "'AddPermission'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
