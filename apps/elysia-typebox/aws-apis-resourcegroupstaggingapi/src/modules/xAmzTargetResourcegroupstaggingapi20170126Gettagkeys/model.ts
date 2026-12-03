import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel = {
  GetTagKeysQuery: t.Object({ PaginationToken: t.Optional(t.String()) }),
  GetTagKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ResourceGroupsTaggingAPI_20170126.GetTagKeys'),
  }),
} as const

export type XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel = {
  [k in keyof typeof XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel]: UnwrapSchema<
    (typeof XAmzTargetResourcegroupstaggingapi20170126GettagkeysModel)[k]
  >
}
