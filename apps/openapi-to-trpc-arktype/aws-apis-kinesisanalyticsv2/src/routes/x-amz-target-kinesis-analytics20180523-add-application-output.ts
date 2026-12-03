import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationOutputRequestSchema,
  AddApplicationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationOutputRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationOutput: t.procedure
    .input(AddApplicationOutputRequestSchema)
    .output(AddApplicationOutputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
