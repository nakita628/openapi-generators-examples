import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetTimeSeriesServiceStatisticsResultSchema,
} from '../components'

export const timeSeriesServiceStatisticsHandler = new Hono().post(
  '/TimeSeriesServiceStatistics',
  describeRoute({
    operationId: 'GetTimeSeriesServiceStatistics',
    description: 'Get an aggregation of service statistics defined by a specific time range.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetTimeSeriesServiceStatisticsResultSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      StartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start of the time frame for which to aggregate statistics.'),
      ),
      EndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end of the time frame for which to aggregate statistics.'),
      ),
      GroupName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The case-sensitive name of the group for which to pull statistics from.'),
        ),
      ),
      GroupARN: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
          v.description(
            'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
          ),
        ),
      ),
      EntitySelectorExpression: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
          ),
        ),
      ),
      Period: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Aggregation period in seconds.')),
      ),
      ForecastStatistics: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
          ),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
