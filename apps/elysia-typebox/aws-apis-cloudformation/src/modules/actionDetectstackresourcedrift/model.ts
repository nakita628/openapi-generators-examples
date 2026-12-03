import { t, type UnwrapSchema } from 'elysia'

export const ActionDetectstackresourcedriftModel = {
  GET_DetectStackResourceDriftQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    LogicalResourceId: t.String(),
    Action: t.Literal('DetectStackResourceDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DetectStackResourceDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetectStackResourceDriftQuery: t.Object({
    Action: t.Literal('DetectStackResourceDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DetectStackResourceDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetectstackresourcedriftModel = {
  [k in keyof typeof ActionDetectstackresourcedriftModel]: UnwrapSchema<
    (typeof ActionDetectstackresourcedriftModel)[k]
  >
}
