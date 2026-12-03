import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletechangesetModel = {
  GET_DeleteChangeSetQuery: t.Object({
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
    Action: t.Literal('DeleteChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DeleteChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteChangeSetQuery: t.Object({
    Action: t.Literal('DeleteChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DeleteChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletechangesetModel = {
  [k in keyof typeof ActionDeletechangesetModel]: UnwrapSchema<
    (typeof ActionDeletechangesetModel)[k]
  >
}
