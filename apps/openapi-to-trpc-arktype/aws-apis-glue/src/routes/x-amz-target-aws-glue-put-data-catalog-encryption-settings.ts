import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutDataCatalogEncryptionSettingsRequestSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutDataCatalogEncryptionSettingsRouter = t.router({
  postXAmzTargetAWSGluePutDataCatalogEncryptionSettings: t.procedure
    .input(PutDataCatalogEncryptionSettingsRequestSchema)
    .output(PutDataCatalogEncryptionSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
