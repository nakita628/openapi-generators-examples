import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetResourcegroupstaggingapi20170126GetresourcesModel = {
  GetResourcesQuery: t.Object({
    ResourcesPerPage: t.Optional(t.String()),
    PaginationToken: t.Optional(t.String()),
  }),
  GetResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ResourceGroupsTaggingAPI_20170126.GetResources'),
  }),
} as const

export type XAmzTargetResourcegroupstaggingapi20170126GetresourcesModel = {
  [k in keyof typeof XAmzTargetResourcegroupstaggingapi20170126GetresourcesModel]: UnwrapSchema<
    (typeof XAmzTargetResourcegroupstaggingapi20170126GetresourcesModel)[k]
  >
}
