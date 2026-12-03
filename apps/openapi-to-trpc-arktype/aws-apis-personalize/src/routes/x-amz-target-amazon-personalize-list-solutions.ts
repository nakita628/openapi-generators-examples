import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListSolutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'datasetGroupArn?': type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
        ),
      }),
    )
    .output(ListSolutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
