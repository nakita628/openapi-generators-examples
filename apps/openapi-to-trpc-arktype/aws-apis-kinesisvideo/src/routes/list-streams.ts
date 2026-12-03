import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ComparisonOperatorSchema, ListStreamsOutputSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const listStreamsRouter = t.router({
  postListStreams: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StreamNameCondition?': type({
          'ComparisonOperator?': type(ComparisonOperatorSchema).and(
            type('unknown').describe(
              'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
            ),
          ),
          'ComparisonValue?': type(StreamNameSchema).and(
            type('unknown').describe('A value to compare.'),
          ),
        }).describe(
          'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
        ),
      }),
    )
    .output(ListStreamsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
