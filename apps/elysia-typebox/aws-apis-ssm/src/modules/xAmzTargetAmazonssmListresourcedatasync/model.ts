import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmListresourcedatasyncModel = {
  ListResourceDataSyncQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListResourceDataSyncHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.ListResourceDataSync'),
  }),
} as const

export type XAmzTargetAmazonssmListresourcedatasyncModel = {
  [k in keyof typeof XAmzTargetAmazonssmListresourcedatasyncModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmListresourcedatasyncModel)[k]
  >
}
