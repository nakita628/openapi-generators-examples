import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ContinuousExportIdsSchema, DescribeContinuousExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExportsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'exportIds?': type(ContinuousExportIdsSchema).and(
          type('unknown').describe('The unique IDs assigned to the exports.'),
        ),
      }),
    )
    .output(DescribeContinuousExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
