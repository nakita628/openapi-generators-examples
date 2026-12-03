import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3DestinationSchema } from '../components'

export const classificationExportConfigurationHandler = new Hono()
  .get(
    '/classification-export-configuration',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification-export-configuration',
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
        configuration: v.pipe(
          v.partial(
            v.object({
              s3Destination: v.intersect([
                S3DestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
