import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetNotificationConfigurationResponseSchema,
  UpdateNotificationConfigurationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const updateNotificationConfigurationRouter = t.router({
  postUpdateNotificationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotificationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
