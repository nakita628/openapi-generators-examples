import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FrequencySchema } from '../components'

export const updateAnomalyDetectorHandler = new Hono().post(
  '/UpdateAnomalyDetector',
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
        .meta({ description: 'The ARN of the detector to update.' }),
      KmsKeyArn: z
        .string()
        .regex(
          /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
        )
        .min(20)
        .max(2048)
        .meta({ description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.' })
        .exactOptional(),
      AnomalyDetectorDescription: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(256)
        .meta({ description: 'The updated detector description.' })
        .exactOptional(),
      AnomalyDetectorConfig: z
        .object({
          AnomalyDetectorFrequency: z
            .intersection(
              FrequencySchema,
              z
                .any()
                .meta({
                  description: 'The frequency at which the detector analyzes its source data.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: "Contains information about a detector's configuration." })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
