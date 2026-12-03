import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteoptiongroupModel = {
  GET_DeleteOptionGroupQuery: t.Object({
    OptionGroupName: t.String(),
    Action: t.Literal('DeleteOptionGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteOptionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteOptionGroupQuery: t.Object({
    Action: t.Literal('DeleteOptionGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteOptionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteoptiongroupModel = {
  [k in keyof typeof ActionDeleteoptiongroupModel]: UnwrapSchema<
    (typeof ActionDeleteoptiongroupModel)[k]
  >
}
