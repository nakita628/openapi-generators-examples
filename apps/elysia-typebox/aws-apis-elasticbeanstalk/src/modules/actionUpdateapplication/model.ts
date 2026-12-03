import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateapplicationModel = {
  GET_UpdateApplicationQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    Description: t.Optional(t.String({ maxLength: 200 })),
    Action: t.Literal('UpdateApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateApplicationQuery: t.Object({
    Action: t.Literal('UpdateApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateapplicationModel = {
  [k in keyof typeof ActionUpdateapplicationModel]: UnwrapSchema<
    (typeof ActionUpdateapplicationModel)[k]
  >
}
