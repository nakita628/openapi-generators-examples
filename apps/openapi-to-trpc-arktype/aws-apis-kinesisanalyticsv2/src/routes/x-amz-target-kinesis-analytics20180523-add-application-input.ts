import { initTRPC, TRPCError } from '@trpc/server'
import { AddApplicationInputRequestSchema, AddApplicationInputResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationInputRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523AddApplicationInput: t.procedure
    .input(AddApplicationInputRequestSchema)
    .output(AddApplicationInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
