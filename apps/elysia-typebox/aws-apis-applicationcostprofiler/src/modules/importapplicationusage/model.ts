import { t, type UnwrapSchema } from 'elysia'
import { S3BucketSchema, S3BucketRegionSchema, S3KeySchema } from '../../components/schemas'

export const ImportapplicationusageModel = {
  ImportApplicationUsageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ImportApplicationUsageBody: t.Object({
    sourceS3Location: t.Object(
      {
        bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
        region: t.Optional(t.Intersect([S3BucketRegionSchema, t.Unknown()])),
      },
      {
        description:
          'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
      },
    ),
  }),
} as const

export type ImportapplicationusageModel = {
  [k in keyof typeof ImportapplicationusageModel]: UnwrapSchema<
    (typeof ImportapplicationusageModel)[k]
  >
}
