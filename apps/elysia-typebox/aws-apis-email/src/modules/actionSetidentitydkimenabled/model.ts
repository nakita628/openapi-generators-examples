import { t, type UnwrapSchema } from 'elysia'

export const ActionSetidentitydkimenabledModel = {
  GET_SetIdentityDkimEnabledQuery: t.Object({
    Identity: t.String(),
    DkimEnabled: t.Boolean(),
    Action: t.Literal('SetIdentityDkimEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SetIdentityDkimEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIdentityDkimEnabledQuery: t.Object({
    Action: t.Literal('SetIdentityDkimEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SetIdentityDkimEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetidentitydkimenabledModel = {
  [k in keyof typeof ActionSetidentitydkimenabledModel]: UnwrapSchema<
    (typeof ActionSetidentitydkimenabledModel)[k]
  >
}
