import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v2LoggingLevelTargetTypeTargetNameRouter = t.router({
  deleteV2LoggingLevelTargetTypeTargetName: t.procedure
    .input(
      type({
        targetType: "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
        targetName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
