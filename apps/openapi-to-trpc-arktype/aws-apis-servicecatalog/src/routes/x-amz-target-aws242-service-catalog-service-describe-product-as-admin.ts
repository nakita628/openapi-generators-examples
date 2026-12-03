import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProductAsAdminInputSchema,
  DescribeProductAsAdminOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdminRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductAsAdmin: t.procedure
    .input(DescribeProductAsAdminInputSchema)
    .output(DescribeProductAsAdminOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
