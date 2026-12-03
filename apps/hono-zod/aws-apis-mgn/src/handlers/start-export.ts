import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const startExportHandler = new Hono().post(
  '/StartExport',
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
      s3Bucket: z
        .string()
        .regex(/^[a-zA-Z0-9.\-_]{1,255}$/)
        .meta({ description: 'Start export request s3 bucket.' }),
      s3BucketOwner: z
        .string()
        .regex(/[0-9]{12,}/)
        .length(12)
        .meta({ description: 'Start export request s3 bucket owner.' })
        .exactOptional(),
      s3Key: z
        .string()
        .regex(/^[^\x00]{1,1020}\.csv$/)
        .meta({ description: 'Start export request s3key.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
