import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotificationConfigurationRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationConfigurationsRouter = t.router({
  postDeleteNotificationConfigurations: t.procedure
    .input(DeleteNotificationConfigurationRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
