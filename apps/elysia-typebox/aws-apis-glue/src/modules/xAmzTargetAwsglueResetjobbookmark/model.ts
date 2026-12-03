import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueResetjobbookmarkModel = {
  ResetJobBookmarkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.ResetJobBookmark'),
  }),
} as const

export type XAmzTargetAwsglueResetjobbookmarkModel = {
  [k in keyof typeof XAmzTargetAwsglueResetjobbookmarkModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueResetjobbookmarkModel)[k]
  >
}
