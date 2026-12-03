import { initTRPC, TRPCError } from '@trpc/server'
import { SignRequestSchema, SignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceSignRouter = t.router({
  postXAmzTargetTrentServiceSign: t.procedure
    .input(SignRequestSchema)
    .output(SignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
