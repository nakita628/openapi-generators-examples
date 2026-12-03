import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveTagsFromResourceInputSchema,
  RemoveTagsFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630RemoveTagsFromResource: t.procedure
    .input(RemoveTagsFromResourceInputSchema)
    .output(RemoveTagsFromResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
