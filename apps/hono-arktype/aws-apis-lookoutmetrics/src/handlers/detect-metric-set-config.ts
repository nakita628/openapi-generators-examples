import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AutoDetectionS3SourceConfigSchema } from '../components'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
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
        .describe('An anomaly detector ARN.'),
      AutoDetectionMetricSource: type({
        'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
          type('unknown').describe("The source's source config."),
        ),
      }).describe('An auto detection metric source.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
