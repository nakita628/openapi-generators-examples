import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterNameSchema,
  FilterValuesSchema,
  ListImageScanFindingAggregationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ListImageScanFindingAggregationsRouter = t.router({
  postListImageScanFindingAggregations: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'filter?': type({
          'name?': type(FilterNameSchema).and(
            type('unknown').describe('The name of the filter. Filter names are case-sensitive.'),
          ),
          'values?': type(FilterValuesSchema).and(
            type('unknown').describe('The filter values. Filter values are case-sensitive.'),
          ),
        }).describe(
          'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
        ),
      }),
    )
    .output(ListImageScanFindingAggregationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
