import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListRecommendersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListRecommendersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListRecommenders: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'datasetGroupArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
          ),
        ),
      }),
    )
    .output(ListRecommendersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
