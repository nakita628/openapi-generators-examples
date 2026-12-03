import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const timeSeriesServiceStatisticsHandler = new Hono().post(
  '/TimeSeriesServiceStatistics',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      StartTime: Type.String({
        format: 'date-time',
        description: 'The start of the time frame for which to aggregate statistics.',
      }),
      EndTime: Type.String({
        format: 'date-time',
        description: 'The end of the time frame for which to aggregate statistics.',
      }),
      GroupName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The case-sensitive name of the group for which to pull statistics from.',
        }),
      ),
      GroupARN: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 400,
          description:
            'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
        }),
      ),
      EntitySelectorExpression: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 500,
          description:
            'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        }),
      ),
      Period: Type.Optional(Type.Integer({ description: 'Aggregation period in seconds.' })),
      ForecastStatistics: Type.Optional(
        Type.Boolean({
          description:
            'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
        }),
      ),
      NextToken: Type.Optional(Type.String({ description: 'Pagination token.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
