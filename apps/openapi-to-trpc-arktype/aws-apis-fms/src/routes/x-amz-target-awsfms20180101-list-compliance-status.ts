import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListComplianceStatusResponseSchema, PolicyIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListComplianceStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101ListComplianceStatus: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PolicyId: type(PolicyIdSchema).and(
          type('unknown').describe(
            'The ID of the Firewall Manager policy that you want the details for.',
          ),
        ),
      }),
    )
    .output(ListComplianceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
