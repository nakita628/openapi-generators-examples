import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServerCatalogRequestSchema, DeleteServerCatalogResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalogRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteServerCatalog: t.procedure
    .input(DeleteServerCatalogRequestSchema)
    .output(DeleteServerCatalogResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
