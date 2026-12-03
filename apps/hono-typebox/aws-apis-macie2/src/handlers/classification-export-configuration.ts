import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { S3DestinationSchema } from '../components'

export const classificationExportConfigurationHandler = new Hono()
  .get(
    '/classification-export-configuration',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification-export-configuration',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Object(
          {
            s3Destination: Type.Optional(
              Type.Intersect([
                S3DestinationSchema,
                Type.Any({
                  description:
                    'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                }),
              ]),
            ),
          },
          {
            description:
              'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
