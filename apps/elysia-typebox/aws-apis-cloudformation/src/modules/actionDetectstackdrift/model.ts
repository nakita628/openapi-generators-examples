import { t, type UnwrapSchema } from 'elysia'

export const ActionDetectstackdriftModel = {
  GET_DetectStackDriftQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    LogicalResourceIds: t.Optional(t.Array(t.String(), { minItems: 1, maxItems: 200 })),
    Action: t.Literal('DetectStackDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DetectStackDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetectStackDriftQuery: t.Object({
    Action: t.Literal('DetectStackDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DetectStackDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetectstackdriftModel = {
  [k in keyof typeof ActionDetectstackdriftModel]: UnwrapSchema<
    (typeof ActionDetectstackdriftModel)[k]
  >
}
