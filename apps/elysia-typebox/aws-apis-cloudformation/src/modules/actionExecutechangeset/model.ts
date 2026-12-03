import { t, type UnwrapSchema } from 'elysia'

export const ActionExecutechangesetModel = {
  GET_ExecuteChangeSetQuery: t.Object({
    ChangeSetName: t.String({
      pattern: '[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*',
      minLength: 1,
      maxLength: 1600,
    }),
    StackName: t.Optional(
      t.String({
        pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
        minLength: 1,
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    DisableRollback: t.Optional(t.Boolean()),
    RetainExceptOnCreate: t.Optional(t.Boolean()),
    Action: t.Literal('ExecuteChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ExecuteChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExecuteChangeSetQuery: t.Object({
    Action: t.Literal('ExecuteChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ExecuteChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExecutechangesetModel = {
  [k in keyof typeof ActionExecutechangesetModel]: UnwrapSchema<
    (typeof ActionExecutechangesetModel)[k]
  >
}
