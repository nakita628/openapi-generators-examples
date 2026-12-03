import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbsubnetgroupModel = {
  GET_DeleteDBSubnetGroupQuery: t.Object({
    DBSubnetGroupName: t.String(),
    Action: t.Literal('DeleteDBSubnetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBSubnetGroupQuery: t.Object({
    Action: t.Literal('DeleteDBSubnetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBSubnetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbsubnetgroupModel = {
  [k in keyof typeof ActionDeletedbsubnetgroupModel]: UnwrapSchema<
    (typeof ActionDeletedbsubnetgroupModel)[k]
  >
}
