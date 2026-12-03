import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeInstancePatchStatesResultSchema, InstanceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchStatesRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatchStates: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        InstanceIds: type(InstanceIdListSchema).and(
          type('unknown').describe(
            'The ID of the managed node for which patch state information should be retrieved.',
          ),
        ),
      }),
    )
    .output(DescribeInstancePatchStatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
