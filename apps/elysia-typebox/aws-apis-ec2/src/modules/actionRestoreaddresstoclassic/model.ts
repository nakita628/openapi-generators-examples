import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoreaddresstoclassicModel = {
  GET_RestoreAddressToClassicQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    PublicIp: t.String(),
    Action: t.Literal('RestoreAddressToClassic'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RestoreAddressToClassicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreAddressToClassicQuery: t.Object({
    Action: t.Literal('RestoreAddressToClassic'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RestoreAddressToClassicHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoreaddresstoclassicModel = {
  [k in keyof typeof ActionRestoreaddresstoclassicModel]: UnwrapSchema<
    (typeof ActionRestoreaddresstoclassicModel)[k]
  >
}
