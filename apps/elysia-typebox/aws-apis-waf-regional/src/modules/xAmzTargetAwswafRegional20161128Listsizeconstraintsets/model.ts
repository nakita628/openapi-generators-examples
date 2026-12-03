import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwswafRegional20161128ListsizeconstraintsetsModel = {
  ListSizeConstraintSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSWAF_Regional_20161128.ListSizeConstraintSets'),
  }),
} as const

export type XAmzTargetAwswafRegional20161128ListsizeconstraintsetsModel = {
  [k in keyof typeof XAmzTargetAwswafRegional20161128ListsizeconstraintsetsModel]: UnwrapSchema<
    (typeof XAmzTargetAwswafRegional20161128ListsizeconstraintsetsModel)[k]
  >
}
