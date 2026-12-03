import { t, type UnwrapSchema } from 'elysia'
import { AccountIDSchema, S3BucketNameSchema, S3KeySchema } from '../../components/schemas'

export const StartimportModel = {
  StartImportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartImportBody: t.Object({
    clientToken: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'Start import request client token.' }),
    ),
    s3BucketSource: t.Object(
      {
        s3Bucket: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
        s3BucketOwner: t.Optional(t.Intersect([AccountIDSchema, t.Unknown()])),
        s3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
      },
      { description: 'S3 bucket source.' },
    ),
  }),
} as const

export type StartimportModel = {
  [k in keyof typeof StartimportModel]: UnwrapSchema<(typeof StartimportModel)[k]>
}
