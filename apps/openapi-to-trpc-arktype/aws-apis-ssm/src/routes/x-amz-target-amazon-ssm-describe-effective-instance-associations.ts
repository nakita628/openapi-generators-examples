import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEffectiveInstanceAssociationsResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectiveInstanceAssociationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectiveInstanceAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceId: type(InstanceIdSchema).and(
          type('unknown').describe(
            'The managed node ID for which you want to view all associations.',
          ),
        ),
      }),
    )
    .output(DescribeEffectiveInstanceAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
