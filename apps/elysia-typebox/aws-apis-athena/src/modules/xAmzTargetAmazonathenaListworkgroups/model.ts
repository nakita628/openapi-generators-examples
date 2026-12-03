import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaListworkgroupsModel = {
  ListWorkGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListWorkGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.ListWorkGroups'),
  }),
} as const

export type XAmzTargetAmazonathenaListworkgroupsModel = {
  [k in keyof typeof XAmzTargetAmazonathenaListworkgroupsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaListworkgroupsModel)[k]
  >
}
