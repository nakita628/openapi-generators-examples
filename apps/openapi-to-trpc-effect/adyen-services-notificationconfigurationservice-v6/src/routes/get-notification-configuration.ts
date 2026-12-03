import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getNotificationConfigurationRouter = t.router({
  postGetNotificationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetNotificationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
