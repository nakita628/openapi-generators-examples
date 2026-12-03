import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLocationFsxLustreRequestSchema,
  CreateLocationFsxLustreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxLustreRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxLustre: t.procedure
    .input(CreateLocationFsxLustreRequestSchema)
    .output(CreateLocationFsxLustreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
