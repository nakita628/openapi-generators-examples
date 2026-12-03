import { initTRPC, TRPCError } from '@trpc/server'
import { AddAttachmentsToSetRequestSchema, AddAttachmentsToSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415AddAttachmentsToSetRouter = t.router({
  postXAmzTargetAWSSupport20130415AddAttachmentsToSet: t.procedure
    .input(AddAttachmentsToSetRequestSchema)
    .output(AddAttachmentsToSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
