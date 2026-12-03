import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3BucketNameSchema, AccountIDSchema, S3KeySchema } from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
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
      clientToken: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'Start import request client token.' })
        .exactOptional(),
      s3BucketSource: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketNameSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
            )
            .exactOptional(),
          s3BucketOwner: z
            .intersection(
              AccountIDSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
            )
            .exactOptional(),
          s3Key: z
            .intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' }))
            .exactOptional(),
        })
        .meta({ description: 'S3 bucket source.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
