import { initTRPC, TRPCError } from '@trpc/server'
import { ImportCatalogToGlueRequestSchema, ImportCatalogToGlueResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueImportCatalogToGlueRouter = t.router({
  postXAmzTargetAWSGlueImportCatalogToGlue: t.procedure
    .input(ImportCatalogToGlueRequestSchema)
    .output(ImportCatalogToGlueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
