import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UUIDSchema, TimeSeriesIdSchema } from '../components'

export const getFeedbackHandler = new Hono().post(
  '/GetFeedback',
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
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      AnomalyGroupTimeSeriesFeedback: v.pipe(
        v.partial(
          v.object({
            AnomalyGroupId: v.intersect([
              UUIDSchema,
              v.pipe(v.any(), v.description('The ID of the anomaly group.')),
            ]),
            TimeSeriesId: v.intersect([
              TimeSeriesIdSchema,
              v.pipe(v.any(), v.description('The ID of the metric.')),
            ]),
          }),
        ),
        v.description('An anomalous metric in an anomaly group.'),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results to return.'),
        ),
      ),
      NextToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(3000)),
          v.description(
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
