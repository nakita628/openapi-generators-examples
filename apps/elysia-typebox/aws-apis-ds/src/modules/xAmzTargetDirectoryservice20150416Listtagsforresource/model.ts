import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDirectoryservice20150416ListtagsforresourceModel = {
  ListTagsForResourceQuery: t.Object({
    Limit: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DirectoryService_20150416.ListTagsForResource'),
  }),
} as const

export type XAmzTargetDirectoryservice20150416ListtagsforresourceModel = {
  [k in keyof typeof XAmzTargetDirectoryservice20150416ListtagsforresourceModel]: UnwrapSchema<
    (typeof XAmzTargetDirectoryservice20150416ListtagsforresourceModel)[k]
  >
}
