import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDataCatalogEncryptionSettingsRequestSchema,
  GetDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataCatalogEncryptionSettingsRouter = t.router({
  postXAmzTargetAWSGlueGetDataCatalogEncryptionSettings: t.procedure
    .input(GetDataCatalogEncryptionSettingsRequestSchema)
    .output(GetDataCatalogEncryptionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
