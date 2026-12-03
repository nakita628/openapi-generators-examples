import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeInstanceAssociationsStatusResultSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstanceAssociationsStatusRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatus: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceId: type(InstanceIdSchema).and(
          type('unknown').describe(
            'The managed node IDs for which you want association status information.',
          ),
        ),
      }),
    )
    .output(DescribeInstanceAssociationsStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
