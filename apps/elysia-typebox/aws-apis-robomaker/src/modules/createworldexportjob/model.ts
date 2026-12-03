import { t, type UnwrapSchema } from 'elysia'
import { ArnSchema, S3BucketSchema, S3KeySchema, TagValueSchema } from '../../components/schemas'

export const CreateworldexportjobModel = {
  CreateWorldExportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorldExportJobBody: t.Object({
    clientRequestToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    worlds: t.Array(ArnSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
    }),
    outputLocation: t.Object(
      {
        s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
        s3Prefix: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
      },
      { description: 'The output location.' },
    ),
    iamRole: t.String({
      pattern: 'arn:aws:iam::\\w+:role/.*',
      minLength: 1,
      maxLength: 255,
      description:
        'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the world export job.',
      }),
    ),
  }),
} as const

export type CreateworldexportjobModel = {
  [k in keyof typeof CreateworldexportjobModel]: UnwrapSchema<(typeof CreateworldexportjobModel)[k]>
}
