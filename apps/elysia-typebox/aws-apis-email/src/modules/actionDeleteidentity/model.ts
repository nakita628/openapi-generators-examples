import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteidentityModel = {
  GET_DeleteIdentityQuery: t.Object({
    Identity: t.String(),
    Action: t.Literal('DeleteIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteIdentityQuery: t.Object({
    Action: t.Literal('DeleteIdentity'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteidentityModel = {
  [k in keyof typeof ActionDeleteidentityModel]: UnwrapSchema<(typeof ActionDeleteidentityModel)[k]>
}
