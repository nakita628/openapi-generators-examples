import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListCampaignsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListCampaignsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListCampaigns: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'solutionArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the solution to list the campaigns for. When a solution is not specified, all the campaigns associated with the account are listed.',
          ),
        ),
      }),
    )
    .output(ListCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
