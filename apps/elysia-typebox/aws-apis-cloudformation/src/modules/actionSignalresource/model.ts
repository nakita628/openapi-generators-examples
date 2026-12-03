import { t, type UnwrapSchema } from 'elysia'

export const ActionSignalresourceModel = {
  GET_SignalResourceQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    LogicalResourceId: t.String(),
    UniqueId: t.String({ minLength: 1, maxLength: 64 }),
    Status: t.UnionEnum(['SUCCESS', 'FAILURE'], { default: undefined }),
    Action: t.Literal('SignalResource'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_SignalResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SignalResourceQuery: t.Object({
    Action: t.Literal('SignalResource'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_SignalResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSignalresourceModel = {
  [k in keyof typeof ActionSignalresourceModel]: UnwrapSchema<(typeof ActionSignalresourceModel)[k]>
}
