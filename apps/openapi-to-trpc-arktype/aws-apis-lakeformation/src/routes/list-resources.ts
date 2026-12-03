import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListResourcesRouter = t.router({
  postListResources: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'FilterConditionList?': type(type(FilterConditionSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe(
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
          ),
      }),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
