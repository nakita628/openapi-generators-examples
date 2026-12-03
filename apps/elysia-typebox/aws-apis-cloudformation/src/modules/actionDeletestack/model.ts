import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletestackModel = {
  GET_DeleteStackQuery: t.Object({
    StackName: t.String(),
    RetainResources: t.Optional(t.Array(t.String())),
    RoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('DeleteStack'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DeleteStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteStackQuery: t.Object({
    Action: t.Literal('DeleteStack'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DeleteStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletestackModel = {
  [k in keyof typeof ActionDeletestackModel]: UnwrapSchema<(typeof ActionDeletestackModel)[k]>
}
