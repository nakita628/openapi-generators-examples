import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateOpsItemRelatedItemRequestSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDisassociateOpsItemRelatedItemRouter = t.router({
  postXAmzTargetAmazonSSMDisassociateOpsItemRelatedItem: t.procedure
    .input(DisassociateOpsItemRelatedItemRequestSchema)
    .output(DisassociateOpsItemRelatedItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
