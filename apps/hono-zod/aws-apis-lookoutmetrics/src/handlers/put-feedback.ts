import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UUIDSchema, TimeSeriesIdSchema, BooleanSchema } from '../components'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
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
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      AnomalyGroupTimeSeriesFeedback: z
        .object({
          AnomalyGroupId: z
            .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
            .exactOptional(),
          TimeSeriesId: z
            .intersection(
              TimeSeriesIdSchema,
              z.any().meta({ description: 'The ID of the metric.' }),
            )
            .exactOptional(),
          IsAnomaly: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Feedback for an anomalous metric.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
