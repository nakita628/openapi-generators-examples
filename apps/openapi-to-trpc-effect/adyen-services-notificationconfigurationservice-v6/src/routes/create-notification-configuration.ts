import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const createNotificationConfigurationRouter = t.router({
  postCreateNotificationConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateNotificationConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
