import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclustersubnetgroupModel = {
  GET_ModifyClusterSubnetGroupQuery: t.Object({
    ClusterSubnetGroupName: t.String({ maxLength: 2147483647 }),
    Description: t.Optional(t.String({ maxLength: 2147483647 })),
    SubnetIds: t.Array(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('ModifyClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterSubnetGroupQuery: t.Object({
    Action: t.Literal('ModifyClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclustersubnetgroupModel = {
  [k in keyof typeof ActionModifyclustersubnetgroupModel]: UnwrapSchema<
    (typeof ActionModifyclustersubnetgroupModel)[k]
  >
}
