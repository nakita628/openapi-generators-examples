import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecustomdbengineversionModel = {
  GET_DeleteCustomDBEngineVersionQuery: t.Object({
    Engine: t.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
    EngineVersion: t.String({ pattern: '^[a-z0-9_.-]{1,60}$', minLength: 1, maxLength: 60 }),
    Action: t.Literal('DeleteCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCustomDBEngineVersionQuery: t.Object({
    Action: t.Literal('DeleteCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecustomdbengineversionModel = {
  [k in keyof typeof ActionDeletecustomdbengineversionModel]: UnwrapSchema<
    (typeof ActionDeletecustomdbengineversionModel)[k]
  >
}
