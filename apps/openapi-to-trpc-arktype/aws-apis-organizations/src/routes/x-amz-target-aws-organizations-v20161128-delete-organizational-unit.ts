import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteOrganizationalUnitRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit: t.procedure
    .input(DeleteOrganizationalUnitRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
