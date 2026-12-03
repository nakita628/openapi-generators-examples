import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribevaliddbinstancemodificationsModel = {
  GET_DescribeValidDBInstanceModificationsQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    Action: t.Literal('DescribeValidDBInstanceModifications'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeValidDBInstanceModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeValidDBInstanceModificationsQuery: t.Object({
    Action: t.Literal('DescribeValidDBInstanceModifications'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeValidDBInstanceModificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevaliddbinstancemodificationsModel = {
  [k in keyof typeof ActionDescribevaliddbinstancemodificationsModel]: UnwrapSchema<
    (typeof ActionDescribevaliddbinstancemodificationsModel)[k]
  >
}
