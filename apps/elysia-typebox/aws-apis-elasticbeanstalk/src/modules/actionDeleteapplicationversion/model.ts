import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteapplicationversionModel = {
  GET_DeleteApplicationVersionQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    VersionLabel: t.String({ minLength: 1, maxLength: 100 }),
    DeleteSourceBundle: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteApplicationVersionQuery: t.Object({
    Action: t.Literal('DeleteApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteapplicationversionModel = {
  [k in keyof typeof ActionDeleteapplicationversionModel]: UnwrapSchema<
    (typeof ActionDeleteapplicationversionModel)[k]
  >
}
