import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityRecognizerFilterSchema, ListEntityRecognizersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizersRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filter?': type(EntityRecognizerFilterSchema).and(
          type('unknown').describe(
            'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
          ),
        ),
      }),
    )
    .output(ListEntityRecognizersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
