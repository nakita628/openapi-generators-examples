import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagOptionsFiltersSchema, ListTagOptionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListTagOptionsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListTagOptions: t.procedure
    .input(
      type({
        'PageSize?': 'string',
        'PageToken?': 'string',
        'Filters?': type(ListTagOptionsFiltersSchema).and(
          type('unknown').describe(
            'The search filters. If no search filters are specified, the output includes all TagOptions.',
          ),
        ),
      }),
    )
    .output(ListTagOptionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
