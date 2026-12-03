import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackresourcesModel = {
  GET_DescribeStackResourcesQuery: t.Object({
    StackName: t.Optional(t.String()),
    LogicalResourceId: t.Optional(t.String()),
    PhysicalResourceId: t.Optional(t.String()),
    Action: t.Literal('DescribeStackResources'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackResourcesQuery: t.Object({
    Action: t.Literal('DescribeStackResources'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackresourcesModel = {
  [k in keyof typeof ActionDescribestackresourcesModel]: UnwrapSchema<
    (typeof ActionDescribestackresourcesModel)[k]
  >
}
