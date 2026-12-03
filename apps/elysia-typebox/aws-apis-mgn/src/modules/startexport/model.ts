import { t, type UnwrapSchema } from 'elysia'

export const StartexportModel = {
  StartExportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartExportBody: t.Object({
    s3Bucket: t.String({
      pattern: '^[a-zA-Z0-9.\\-_]{1,255}$',
      description: 'Start export request s3 bucket.',
    }),
    s3BucketOwner: t.Optional(
      t.String({
        pattern: '[0-9]{12,}',
        minLength: 12,
        maxLength: 12,
        description: 'Start export request s3 bucket owner.',
      }),
    ),
    s3Key: t.String({
      pattern: '^[^\\x00]{1,1020}\\.csv$',
      description: 'Start export request s3key.',
    }),
  }),
} as const

export type StartexportModel = {
  [k in keyof typeof StartexportModel]: UnwrapSchema<(typeof StartexportModel)[k]>
}
