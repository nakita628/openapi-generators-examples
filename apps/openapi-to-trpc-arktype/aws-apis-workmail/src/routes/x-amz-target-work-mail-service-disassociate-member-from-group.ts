import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateMemberFromGroupRequestSchema,
  DisassociateMemberFromGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDisassociateMemberFromGroupRouter = t.router({
  postXAmzTargetWorkMailServiceDisassociateMemberFromGroup: t.procedure
    .input(DisassociateMemberFromGroupRequestSchema)
    .output(DisassociateMemberFromGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
