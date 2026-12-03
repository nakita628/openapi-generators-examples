import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListFiltersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListFiltersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListFilters: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'datasetGroupArn?': type(ArnSchema).and(
          type('unknown').describe('The ARN of the dataset group that contains the filters.'),
        ),
      }),
    )
    .output(ListFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
