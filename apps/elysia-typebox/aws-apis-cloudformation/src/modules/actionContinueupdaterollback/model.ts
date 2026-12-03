import { t, type UnwrapSchema } from 'elysia'

export const ActionContinueupdaterollbackModel = {
  GET_ContinueUpdateRollbackQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    RoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    ResourcesToSkip: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z0-9]+|[a-zA-Z][-a-zA-Z0-9]*\\.[a-zA-Z0-9]+' })),
    ),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('ContinueUpdateRollback'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ContinueUpdateRollbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ContinueUpdateRollbackQuery: t.Object({
    Action: t.Literal('ContinueUpdateRollback'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ContinueUpdateRollbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionContinueupdaterollbackModel = {
  [k in keyof typeof ActionContinueupdaterollbackModel]: UnwrapSchema<
    (typeof ActionContinueupdaterollbackModel)[k]
  >
}
