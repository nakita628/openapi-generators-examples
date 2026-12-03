import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclustersubnetgroupModel = {
  GET_DeleteClusterSubnetGroupQuery: t.Object({
    ClusterSubnetGroupName: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClusterSubnetGroupQuery: t.Object({
    Action: t.Literal('DeleteClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclustersubnetgroupModel = {
  [k in keyof typeof ActionDeleteclustersubnetgroupModel]: UnwrapSchema<
    (typeof ActionDeleteclustersubnetgroupModel)[k]
  >
}
