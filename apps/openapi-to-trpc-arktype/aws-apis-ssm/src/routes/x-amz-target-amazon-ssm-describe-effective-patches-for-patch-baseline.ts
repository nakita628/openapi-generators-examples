import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaselineIdSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMDescribeEffectivePatchesForPatchBaseline: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        BaselineId: type(BaselineIdSchema).and(
          type('unknown').describe(
            'The ID of the patch baseline to retrieve the effective patches for.',
          ),
        ),
      }),
    )
    .output(DescribeEffectivePatchesForPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
