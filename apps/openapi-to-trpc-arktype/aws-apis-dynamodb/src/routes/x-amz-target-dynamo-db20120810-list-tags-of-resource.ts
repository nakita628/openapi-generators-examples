import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsOfResourceInputSchema, ListTagsOfResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListTagsOfResourceRouter = t.router({
  postXAmzTargetDynamoDB20120810ListTagsOfResource: t.procedure
    .input(ListTagsOfResourceInputSchema)
    .output(ListTagsOfResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
