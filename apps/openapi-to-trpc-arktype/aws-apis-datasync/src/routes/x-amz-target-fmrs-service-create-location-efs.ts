import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationEfsRequestSchema, CreateLocationEfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationEfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationEfs: t.procedure
    .input(CreateLocationEfsRequestSchema)
    .output(CreateLocationEfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
