import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getNotificationsRouter = t.router({
  getGetNotifications: t.procedure
    .input(type({ 'page_size?': 'number.integer', 'page?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
