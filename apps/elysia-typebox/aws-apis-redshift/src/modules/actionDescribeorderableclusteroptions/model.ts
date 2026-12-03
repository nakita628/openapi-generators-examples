import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeorderableclusteroptionsModel = {
  GET_DescribeOrderableClusterOptionsQuery: t.Object({
    ClusterVersion: t.Optional(t.String({ maxLength: 2147483647 })),
    NodeType: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeOrderableClusterOptions'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeOrderableClusterOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeOrderableClusterOptionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeOrderableClusterOptions'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeOrderableClusterOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeorderableclusteroptionsModel = {
  [k in keyof typeof ActionDescribeorderableclusteroptionsModel]: UnwrapSchema<
    (typeof ActionDescribeorderableclusteroptionsModel)[k]
  >
}
