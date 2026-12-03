import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateRandomRequestSchema, GenerateRandomResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateRandomRouter = t.router({
  postXAmzTargetTrentServiceGenerateRandom: t.procedure
    .input(GenerateRandomRequestSchema)
    .output(GenerateRandomResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
