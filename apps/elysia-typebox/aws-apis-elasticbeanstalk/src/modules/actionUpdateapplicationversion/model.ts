import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateapplicationversionModel = {
  GET_UpdateApplicationVersionQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    VersionLabel: t.String({ minLength: 1, maxLength: 100 }),
    Description: t.Optional(t.String({ maxLength: 200 })),
    Action: t.Literal('UpdateApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateApplicationVersionQuery: t.Object({
    Action: t.Literal('UpdateApplicationVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateApplicationVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateapplicationversionModel = {
  [k in keyof typeof ActionUpdateapplicationversionModel]: UnwrapSchema<
    (typeof ActionUpdateapplicationversionModel)[k]
  >
}
