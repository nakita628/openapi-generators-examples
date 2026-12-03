import { initTRPC, TRPCError } from '@trpc/server'
import { ImportKeyMaterialRequestSchema, ImportKeyMaterialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceImportKeyMaterialRouter = t.router({
  postXAmzTargetTrentServiceImportKeyMaterial: t.procedure
    .input(ImportKeyMaterialRequestSchema)
    .output(ImportKeyMaterialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
