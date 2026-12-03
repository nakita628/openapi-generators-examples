import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestackeventsModel = {
  GET_DescribeStackEventsQuery: t.Object({
    StackName: t.Optional(t.String()),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('DescribeStackEvents'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeStackEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStackEventsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeStackEvents'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeStackEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestackeventsModel = {
  [k in keyof typeof ActionDescribestackeventsModel]: UnwrapSchema<
    (typeof ActionDescribestackeventsModel)[k]
  >
}
