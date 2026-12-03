import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AutoDetectionS3SourceConfigSchema } from '../components'

export const detectMetricSetConfigHandler = new Hono().post(
  '/DetectMetricSetConfig',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'An anomaly detector ARN.' }),
      AutoDetectionMetricSource: z
        .object({
          S3SourceConfig: z
            .intersection(
              AutoDetectionS3SourceConfigSchema,
              z.any().meta({ description: "The source's source config." }),
            )
            .exactOptional(),
        })
        .meta({ description: 'An auto detection metric source.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
