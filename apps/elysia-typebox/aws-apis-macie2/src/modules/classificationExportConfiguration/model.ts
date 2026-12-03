import { t, type UnwrapSchema } from 'elysia'
import { S3DestinationSchema } from '../../components/schemas'

export const ClassificationExportConfigurationModel = {
  GetClassificationExportConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutClassificationExportConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutClassificationExportConfigurationBody: t.Object({
    configuration: t.Object(
      { s3Destination: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
      {
        description:
          'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
      },
    ),
  }),
} as const

export type ClassificationExportConfigurationModel = {
  [k in keyof typeof ClassificationExportConfigurationModel]: UnwrapSchema<
    (typeof ClassificationExportConfigurationModel)[k]
  >
}
