import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbsubnetgroupModel = {
  GET_ModifyDBSubnetGroupQuery: t.Object({
    DBSubnetGroupName: t.String(),
    DBSubnetGroupDescription: t.Optional(t.String()),
    SubnetIds: t.Array(t.String()),
    Action: t.Literal('ModifyDBSubnetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBSubnetGroupQuery: t.Object({
    Action: t.Literal('ModifyDBSubnetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbsubnetgroupModel = {
  [k in keyof typeof ActionModifydbsubnetgroupModel]: UnwrapSchema<
    (typeof ActionModifydbsubnetgroupModel)[k]
  >
}
