import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const getActionableNotificationsRouter = t.router({
  getGetActionableNotifications: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
