import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const testNotificationConfigurationRouter = t.router({
  postTestNotificationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(TestNotificationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(TestNotificationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
