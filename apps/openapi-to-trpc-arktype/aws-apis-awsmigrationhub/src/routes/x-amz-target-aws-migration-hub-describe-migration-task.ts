import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeMigrationTaskRequestSchema,
  DescribeMigrationTaskResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDescribeMigrationTaskRouter = t.router({
  postXAmzTargetAWSMigrationHubDescribeMigrationTask: t.procedure
    .input(DescribeMigrationTaskRequestSchema)
    .output(DescribeMigrationTaskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
