import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFileSystemAssociationsInputSchema,
  DescribeFileSystemAssociationsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeFileSystemAssociations: t.procedure
    .input(DescribeFileSystemAssociationsInputSchema)
    .output(DescribeFileSystemAssociationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
