import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3BucketSchema, S3KeySchema } from '../components'

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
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
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
      name: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(255)
        .meta({ description: 'The name of the template.' })
        .exactOptional(),
      templateBody: z
        .string()
        .regex(/[\S\s]+/)
        .min(1)
        .max(262144)
        .meta({ description: 'The world template body.' })
        .exactOptional(),
      templateLocation: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketSchema,
              z.any().meta({ description: 'The Amazon S3 bucket name.' }),
            )
            .exactOptional(),
          s3Key: z
            .intersection(
              S3KeySchema,
              z
                .any()
                .meta({ description: 'The list of S3 keys identifying the data source files.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a template location.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
