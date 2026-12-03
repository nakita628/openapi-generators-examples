import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelNameSchema,
  ComparisonOperatorSchema,
  ListSignalingChannelsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const listSignalingChannelsRouter = t.router({
  postListSignalingChannels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ChannelNameCondition?': type({
          'ComparisonOperator?': type(ComparisonOperatorSchema).and(
            type('unknown').describe(
              'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
            ),
          ),
          'ComparisonValue?': type(ChannelNameSchema).and(
            type('unknown').describe('A value to compare.'),
          ),
        }).describe(
          'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
        ),
      }),
    )
    .output(ListSignalingChannelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
