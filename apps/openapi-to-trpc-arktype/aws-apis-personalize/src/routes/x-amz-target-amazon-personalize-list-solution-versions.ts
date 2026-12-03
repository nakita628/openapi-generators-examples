import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListSolutionVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSolutionVersionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSolutionVersions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'solutionArn?': type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the solution.'),
        ),
      }),
    )
    .output(ListSolutionVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
