import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3DestinationSchema } from '../components'

export const classificationExportConfigurationHandler = new Hono()
  .get(
    '/classification-export-configuration',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification-export-configuration',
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
        configuration: z
          .object({
            s3Destination: z
              .intersection(
                S3DestinationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
