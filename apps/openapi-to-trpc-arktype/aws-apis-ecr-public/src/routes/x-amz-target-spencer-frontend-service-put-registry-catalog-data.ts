import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRegistryCatalogDataRequestSchema,
  PutRegistryCatalogDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServicePutRegistryCatalogDataRouter = t.router({
  postXAmzTargetSpencerFrontendServicePutRegistryCatalogData: t.procedure
    .input(PutRegistryCatalogDataRequestSchema)
    .output(PutRegistryCatalogDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
