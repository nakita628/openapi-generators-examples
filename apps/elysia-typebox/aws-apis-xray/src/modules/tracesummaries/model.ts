import { t, type UnwrapSchema } from 'elysia'
import { NullableDoubleSchema, SamplingStrategyNameSchema } from '../../components/schemas'

export const TracesummariesModel = {
  GetTraceSummariesQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetTraceSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTraceSummariesBody: t.Object({
    StartTime: t.Date({ description: 'The start of the time frame for which to retrieve traces.' }),
    EndTime: t.Date({ description: 'The end of the time frame for which to retrieve traces.' }),
    TimeRangeType: t.Optional(
      t.UnionEnum(['TraceId', 'Event'], {
        description:
          'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        default: undefined,
      }),
    ),
    Sampling: t.Optional(
      t.Boolean({
        description:
          'Set to <code>true</code> to get summaries for only a subset of available traces.',
      }),
    ),
    SamplingStrategy: t.Optional(
      t.Object(
        {
          Name: t.Optional(t.Intersect([SamplingStrategyNameSchema, t.Unknown()])),
          Value: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
        },
        { description: 'The name and value of a sampling rule to apply to a trace summary.' },
      ),
    ),
    FilterExpression: t.Optional(
      t.String({
        description:
          'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          'Specify the pagination token returned by a previous request to retrieve the next page of results.',
      }),
    ),
  }),
} as const

export type TracesummariesModel = {
  [k in keyof typeof TracesummariesModel]: UnwrapSchema<(typeof TracesummariesModel)[k]>
}
