import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FragmentSelectorTypeSchema,
  ListFragmentsOutputSchema,
  TimestampRangeSchema,
} from '../components'

const t = initTRPC.create()

export const listFragmentsRouter = t.router({
  postListFragments: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StreamName?': type('string')
          .and(/[a-zA-Z0-9_.-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamARN</code> parameter.',
          ),
        'StreamARN?': type('string')
          .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the stream from which to retrieve a fragment list. Specify either this parameter or the <code>StreamName</code> parameter.',
          ),
        'FragmentSelector?': type({
          'FragmentSelectorType?': type(FragmentSelectorTypeSchema).and(
            type('unknown').describe('The origin of the timestamps to use (Server or Producer).'),
          ),
          'TimestampRange?': type(TimestampRangeSchema).and(
            type('unknown').describe('The range of timestamps to return.'),
          ),
        }).describe(
          '<p>Describes the timestamp range and timestamp origin of a range of fragments.</p> <p>Only fragments with a start timestamp greater than or equal to the given start time and less than or equal to the end time are returned. For example, if a stream contains fragments with the following start timestamps: </p> <ul> <li> <p>00:00:00</p> </li> <li> <p>00:00:02</p> </li> <li> <p>00:00:04</p> </li> <li> <p>00:00:06</p> </li> </ul> <p> A fragment selector range with a start time of 00:00:01 and end time of 00:00:04 would return the fragments with start times of 00:00:02 and 00:00:04. </p>',
        ),
      }),
    )
    .output(ListFragmentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
