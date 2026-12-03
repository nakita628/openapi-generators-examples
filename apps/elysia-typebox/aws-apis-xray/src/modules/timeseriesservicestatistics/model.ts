import { t, type UnwrapSchema } from 'elysia'

export const TimeseriesservicestatisticsModel = {
  GetTimeSeriesServiceStatisticsQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetTimeSeriesServiceStatisticsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTimeSeriesServiceStatisticsBody: t.Object({
    StartTime: t.Date({
      description: 'The start of the time frame for which to aggregate statistics.',
    }),
    EndTime: t.Date({
      description: 'The end of the time frame for which to aggregate statistics.',
    }),
    GroupName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 32,
        description: 'The case-sensitive name of the group for which to pull statistics from.',
      }),
    ),
    GroupARN: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 400,
        description:
          'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
      }),
    ),
    EntitySelectorExpression: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 500,
        description:
          'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
      }),
    ),
    Period: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Aggregation period in seconds.' }),
    ),
    ForecastStatistics: t.Optional(
      t.Boolean({
        description:
          'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
      }),
    ),
    NextToken: t.Optional(t.String({ description: 'Pagination token.' })),
  }),
} as const

export type TimeseriesservicestatisticsModel = {
  [k in keyof typeof TimeseriesservicestatisticsModel]: UnwrapSchema<
    (typeof TimeseriesservicestatisticsModel)[k]
  >
}
