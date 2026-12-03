import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcalleridentityModel = {
  GET_GetCallerIdentityQuery: t.Object({
    Action: t.Literal('GetCallerIdentity'),
    Version: t.Literal('2011-06-15'),
  }),
  GET_GetCallerIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetCallerIdentityQuery: t.Object({
    Action: t.Literal('GetCallerIdentity'),
    Version: t.Literal('2011-06-15'),
  }),
  POST_GetCallerIdentityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcalleridentityModel = {
  [k in keyof typeof ActionGetcalleridentityModel]: UnwrapSchema<
    (typeof ActionGetcalleridentityModel)[k]
  >
}
