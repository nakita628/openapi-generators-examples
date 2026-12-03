import { t, type UnwrapSchema } from 'elysia'

export const ActionRollbackstackModel = {
  GET_RollbackStackQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    RoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    RetainExceptOnCreate: t.Optional(t.Boolean()),
    Action: t.Literal('RollbackStack'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_RollbackStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RollbackStackQuery: t.Object({
    Action: t.Literal('RollbackStack'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_RollbackStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRollbackstackModel = {
  [k in keyof typeof ActionRollbackstackModel]: UnwrapSchema<(typeof ActionRollbackstackModel)[k]>
}
