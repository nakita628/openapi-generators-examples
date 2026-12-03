import { t, type UnwrapSchema } from 'elysia'

export const ActionCancelupdatestackModel = {
  GET_CancelUpdateStackQuery: t.Object({
    StackName: t.String(),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Action: t.Literal('CancelUpdateStack'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_CancelUpdateStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CancelUpdateStackQuery: t.Object({
    Action: t.Literal('CancelUpdateStack'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_CancelUpdateStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCancelupdatestackModel = {
  [k in keyof typeof ActionCancelupdatestackModel]: UnwrapSchema<
    (typeof ActionCancelupdatestackModel)[k]
  >
}
