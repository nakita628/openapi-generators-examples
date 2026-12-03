import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLocationFsxWindowsRequestSchema,
  CreateLocationFsxWindowsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationFsxWindowsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationFsxWindows: t.procedure
    .input(CreateLocationFsxWindowsRequestSchema)
    .output(CreateLocationFsxWindowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
