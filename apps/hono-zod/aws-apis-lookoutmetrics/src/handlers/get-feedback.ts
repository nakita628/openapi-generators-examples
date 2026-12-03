import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UUIDSchema, TimeSeriesIdSchema } from '../components'

export const getFeedbackHandler = new Hono().post(
  '/GetFeedback',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
        })
        .meta({ description: 'An anomalous metric in an anomaly group.' }),
      MaxResults: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'The maximum number of results to return.' })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(3000)
        .meta({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
