import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesisanalytics20180523ListtagsforresourceModel = {
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('KinesisAnalytics_20180523.ListTagsForResource'),
  }),
} as const

export type XAmzTargetKinesisanalytics20180523ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetKinesisanalytics20180523ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetKinesisanalytics20180523ListtagsforresourceModel)[k]
  >
}
