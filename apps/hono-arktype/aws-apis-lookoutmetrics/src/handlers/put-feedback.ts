import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UUIDSchema, TimeSeriesIdSchema, BooleanSchema } from '../components'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupTimeSeriesFeedback: type({
        'AnomalyGroupId?': type(UUIDSchema).and(
          type('unknown').describe('The ID of the anomaly group.'),
        ),
        'TimeSeriesId?': type(TimeSeriesIdSchema).and(
          type('unknown').describe('The ID of the metric.'),
        ),
        'IsAnomaly?': type(BooleanSchema).and(
          type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
        ),
      }).describe('Feedback for an anomalous metric.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
