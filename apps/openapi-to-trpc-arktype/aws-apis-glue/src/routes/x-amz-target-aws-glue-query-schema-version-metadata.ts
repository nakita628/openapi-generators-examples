import { initTRPC, TRPCError } from '@trpc/server'
import {
  QuerySchemaVersionMetadataInputSchema,
  QuerySchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueQuerySchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGlueQuerySchemaVersionMetadata: t.procedure
    .input(QuerySchemaVersionMetadataInputSchema)
    .output(QuerySchemaVersionMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
