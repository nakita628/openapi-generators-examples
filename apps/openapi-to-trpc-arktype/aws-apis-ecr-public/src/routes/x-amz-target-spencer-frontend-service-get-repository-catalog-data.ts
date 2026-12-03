import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRepositoryCatalogDataRequestSchema,
  GetRepositoryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetRepositoryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetRepositoryCatalogData: t.procedure
    .input(GetRepositoryCatalogDataRequestSchema)
    .output(GetRepositoryCatalogDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
