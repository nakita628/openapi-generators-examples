import { initTRPC, TRPCError } from '@trpc/server'
import {
  GenerateDataKeyPairWithoutPlaintextRequestSchema,
  GenerateDataKeyPairWithoutPlaintextResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextRouter = t.router({
  postXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintext: t.procedure
    .input(GenerateDataKeyPairWithoutPlaintextRequestSchema)
    .output(GenerateDataKeyPairWithoutPlaintextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
