import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribedefaultclusterparametersModel = {
  GET_DescribeDefaultClusterParametersQuery: t.Object({
    ParameterGroupFamily: t.String({ maxLength: 2147483647 }),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeDefaultClusterParameters'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeDefaultClusterParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDefaultClusterParametersQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDefaultClusterParameters'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeDefaultClusterParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedefaultclusterparametersModel = {
  [k in keyof typeof ActionDescribedefaultclusterparametersModel]: UnwrapSchema<
    (typeof ActionDescribedefaultclusterparametersModel)[k]
  >
}
