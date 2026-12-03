import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyMigrationTaskStateRequestSchema,
  NotifyMigrationTaskStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubNotifyMigrationTaskStateRouter = t.router({
  postXAmzTargetAWSMigrationHubNotifyMigrationTaskState: t.procedure
    .input(NotifyMigrationTaskStateRequestSchema)
    .output(NotifyMigrationTaskStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
