import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TimestampSchema, ServiceCollectionSchema } from '../components'

export const anomaliesHandler = new Hono()
  .get(
    '/anomalies/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w~.-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ AccountId: v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)) })),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anomalies/insight/:InsightId',
    sValidator(
      'param',
      v.object({
        InsightId: v.pipe(
          v.string(),
          v.regex(/^[\w-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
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
    sValidator(
      'json',
      v.partial(
        v.object({
          StartTimeRange: v.pipe(
            v.partial(
              v.object({
                FromTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The start time of the time range. ')),
                ]),
                ToTime: v.intersect([
                  TimestampSchema,
                  v.pipe(v.any(), v.description(' The end time of the time range. ')),
                ]),
              }),
            ),
            v.description(
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description(
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
            ),
          ),
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
              v.codePoints(36),
            ),
            v.description(
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
            ),
          ),
          AccountId: v.pipe(
            v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
            v.description('The ID of the Amazon Web Services account. '),
          ),
          Filters: v.pipe(
            v.partial(v.object({ ServiceCollection: ServiceCollectionSchema })),
            v.description(' Specifies one or more service names that are used to list anomalies. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
