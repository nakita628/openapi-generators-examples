import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeUserStackAssociationsRequestSchema,
  DescribeUserStackAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations: t.procedure
    .input(DescribeUserStackAssociationsRequestSchema)
    .output(DescribeUserStackAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
