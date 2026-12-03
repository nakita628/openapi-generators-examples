import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NotificationSchema, UpdateNotificationsRequestSchema } from '../components'

const t = initTRPC.create()

export const updateRouter = t.router({
  postUpdate: t.procedure
    .input(UpdateNotificationsRequestSchema)
    .output(type(NotificationSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
