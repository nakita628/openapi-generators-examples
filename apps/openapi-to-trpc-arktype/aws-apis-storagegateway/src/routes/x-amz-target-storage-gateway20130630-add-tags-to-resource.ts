import { initTRPC, TRPCError } from '@trpc/server'
import { AddTagsToResourceInputSchema, AddTagsToResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddTagsToResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630AddTagsToResource: t.procedure
    .input(AddTagsToResourceInputSchema)
    .output(AddTagsToResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
