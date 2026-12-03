import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeinstanceeventnotificationattributesModel = {
  GET_DescribeInstanceEventNotificationAttributesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceEventNotificationAttributesQuery: t.Object({
    Action: t.Literal('DescribeInstanceEventNotificationAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeInstanceEventNotificationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstanceeventnotificationattributesModel = {
  [k in keyof typeof ActionDescribeinstanceeventnotificationattributesModel]: UnwrapSchema<
    (typeof ActionDescribeinstanceeventnotificationattributesModel)[k]
  >
}
