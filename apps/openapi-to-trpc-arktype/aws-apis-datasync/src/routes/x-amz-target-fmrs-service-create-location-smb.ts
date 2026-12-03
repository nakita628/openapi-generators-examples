import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationSmbRequestSchema, CreateLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationSmb: t.procedure
    .input(CreateLocationSmbRequestSchema)
    .output(CreateLocationSmbResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
