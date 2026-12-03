import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAWSServiceAccessForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter =
  t.router({
    postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization: t.procedure
      .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
      .output(ListAWSServiceAccessForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
