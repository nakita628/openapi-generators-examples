import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { S3DestinationSchema } from '../components'

export const classificationExportConfigurationHandler = new Hono()
  .get(
    '/classification-export-configuration',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification-export-configuration',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        configuration: type({
          's3Destination?': type(S3DestinationSchema).and(
            type('unknown').describe(
              'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
            ),
          ),
        }).describe(
          'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
