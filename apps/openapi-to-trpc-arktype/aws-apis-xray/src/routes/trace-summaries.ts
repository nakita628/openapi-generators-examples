import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetTraceSummariesResultSchema,
  NullableDoubleSchema,
  SamplingStrategyNameSchema,
} from '../components'

const t = initTRPC.create()

export const TraceSummariesRouter = t.router({
  postTraceSummaries: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        StartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The start of the time frame for which to retrieve traces.'),
        EndTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The end of the time frame for which to retrieve traces.'),
        'TimeRangeType?': type("'TraceId' | 'Event'").describe(
          'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        ),
        'Sampling?': type('boolean').describe(
          'Set to <code>true</code> to get summaries for only a subset of available traces.',
        ),
        'SamplingStrategy?': type({
          'Name?': type(SamplingStrategyNameSchema).and(
            type('unknown').describe('The name of a sampling rule.'),
          ),
          'Value?': type(NullableDoubleSchema).and(
            type('unknown').describe('The value of a sampling rule.'),
          ),
        }).describe('The name and value of a sampling rule to apply to a trace summary.'),
        'FilterExpression?': type('string').describe(
          'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        ),
      }),
    )
    .output(GetTraceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
