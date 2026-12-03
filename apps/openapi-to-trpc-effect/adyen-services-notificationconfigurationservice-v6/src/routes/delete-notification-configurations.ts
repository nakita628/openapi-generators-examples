import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteNotificationConfigurationRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationConfigurationsRouter = t.router({
  postDeleteNotificationConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteNotificationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
