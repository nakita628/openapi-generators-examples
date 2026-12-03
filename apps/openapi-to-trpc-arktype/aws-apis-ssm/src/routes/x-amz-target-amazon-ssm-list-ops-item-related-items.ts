import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListOpsItemRelatedItemsResponseSchema,
  OpsItemIdSchema,
  OpsItemRelatedItemsFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemRelatedItemsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemRelatedItems: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'OpsItemId?': type(OpsItemIdSchema).and(
          type('unknown').describe(
            'The ID of the OpsItem for which you want to list all related-item resources.',
          ),
        ),
        'Filters?': type(OpsItemRelatedItemsFiltersSchema).and(
          type('unknown').describe(
            'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
          ),
        ),
      }),
    )
    .output(ListOpsItemRelatedItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
