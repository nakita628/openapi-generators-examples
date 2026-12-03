import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptyRequestSchema, GetNotificationConfigurationListResponseSchema } from '../components'

const t = initTRPC.create()

export const getNotificationConfigurationListRouter = t.router({
  postGetNotificationConfigurationList: t.procedure
    .input(Schema.toStandardSchemaV1(EmptyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNotificationConfigurationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
