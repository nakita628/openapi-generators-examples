import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveAttributesFromFindingsRequestSchema,
  RemoveAttributesFromFindingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceRemoveAttributesFromFindingsRouter = t.router({
  postXAmzTargetInspectorServiceRemoveAttributesFromFindings: t.procedure
    .input(RemoveAttributesFromFindingsRequestSchema)
    .output(RemoveAttributesFromFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
