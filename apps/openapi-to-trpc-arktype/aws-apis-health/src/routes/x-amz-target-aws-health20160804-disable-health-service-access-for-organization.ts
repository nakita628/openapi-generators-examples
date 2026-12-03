import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationRouter = t.router({
  postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganization: t.procedure.mutation(
    () => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    },
  ),
})
