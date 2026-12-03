import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeCrossAccountAccessRoleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeCrossAccountAccessRoleRouter = t.router({
  postXAmzTargetInspectorServiceDescribeCrossAccountAccessRole: t.procedure
    .output(DescribeCrossAccountAccessRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
