import { t, type UnwrapSchema } from 'elysia'

export const S3bucketsModel = {
  ListS3BucketsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListS3BucketsBody: t.Object({
    nextToken: t.Optional(t.String({ description: 'Reserved for future use.' })),
  }),
} as const

export type S3bucketsModel = {
  [k in keyof typeof S3bucketsModel]: UnwrapSchema<(typeof S3bucketsModel)[k]>
}
