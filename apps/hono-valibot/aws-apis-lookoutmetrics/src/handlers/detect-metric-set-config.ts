import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AutoDetectionS3SourceConfigSchema } from '../components'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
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
        v.description('An anomaly detector ARN.'),
      ),
      AutoDetectionMetricSource: v.pipe(
        v.partial(
          v.object({
            S3SourceConfig: v.intersect([
              AutoDetectionS3SourceConfigSchema,
              v.pipe(v.any(), v.description("The source's source config.")),
            ]),
          }),
        ),
        v.description('An auto detection metric source.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
