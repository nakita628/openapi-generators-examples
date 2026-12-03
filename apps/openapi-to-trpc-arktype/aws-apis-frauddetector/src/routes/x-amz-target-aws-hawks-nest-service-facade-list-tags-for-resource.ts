import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FraudDetectorArnSchema, ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeListTagsForResourceRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeListTagsForResource: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        resourceARN: type(FraudDetectorArnSchema).and(
          type('unknown').describe(
            'The ARN that specifies the resource whose tags you want to list.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
