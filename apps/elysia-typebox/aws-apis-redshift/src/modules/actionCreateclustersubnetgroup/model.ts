import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateclustersubnetgroupModel = {
  GET_CreateClusterSubnetGroupQuery: t.Object({
    ClusterSubnetGroupName: t.String({ maxLength: 2147483647 }),
    Description: t.String({ maxLength: 2147483647 }),
    SubnetIds: t.Array(t.String({ maxLength: 2147483647 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClusterSubnetGroupQuery: t.Object({
    Action: t.Literal('CreateClusterSubnetGroup'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateClusterSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclustersubnetgroupModel = {
  [k in keyof typeof ActionCreateclustersubnetgroupModel]: UnwrapSchema<
    (typeof ActionCreateclustersubnetgroupModel)[k]
  >
}
