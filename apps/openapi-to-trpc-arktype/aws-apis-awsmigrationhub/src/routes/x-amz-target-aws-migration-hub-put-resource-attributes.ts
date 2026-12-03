import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutResourceAttributesRequestSchema,
  PutResourceAttributesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubPutResourceAttributesRouter = t.router({
  postXAmzTargetAWSMigrationHubPutResourceAttributes: t.procedure
    .input(PutResourceAttributesRequestSchema)
    .output(PutResourceAttributesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
