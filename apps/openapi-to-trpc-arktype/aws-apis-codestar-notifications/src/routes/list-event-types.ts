import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEventTypesFilterSchema, ListEventTypesResultSchema } from '../components'

const t = initTRPC.create()

export const listEventTypesRouter = t.router({
  postListEventTypes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ListEventTypesFilterSchema)
          .array()
          .describe('The filters to use to return information by service or resource type.'),
      }),
    )
    .output(ListEventTypesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
