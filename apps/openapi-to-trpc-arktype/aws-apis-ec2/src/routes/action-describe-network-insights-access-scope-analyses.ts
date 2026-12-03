import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsAccessScopeAnalysisIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsAccessScopeAnalysesRouter = t.router({
  getActionDescribeNetworkInsightsAccessScopeAnalyses: t.procedure
    .input(
      type({
        'NetworkInsightsAccessScopeAnalysisId?': type(
          type(NetworkInsightsAccessScopeAnalysisIdSchema).and('unknown'),
        ).array(),
        'NetworkInsightsAccessScopeId?': 'string',
        'AnalysisStartTimeBegin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'AnalysisStartTimeEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsAccessScopeAnalyses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsAccessScopeAnalyses: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsAccessScopeAnalyses'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
