import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UUIDSchema, TimeSeriesIdSchema, BooleanSchema } from '../components'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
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
            IsAnomaly: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Feedback on whether the metric is a legitimate anomaly.'),
              ),
            ]),
          }),
        ),
        v.description('Feedback for an anomalous metric.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
