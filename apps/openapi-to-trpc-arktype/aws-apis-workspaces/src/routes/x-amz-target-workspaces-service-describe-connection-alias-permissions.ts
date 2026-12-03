import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConnectionAliasPermissionsRequestSchema,
  DescribeConnectionAliasPermissionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions: t.procedure
    .input(DescribeConnectionAliasPermissionsRequestSchema)
    .output(DescribeConnectionAliasPermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
