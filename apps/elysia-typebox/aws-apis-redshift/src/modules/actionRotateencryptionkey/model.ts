import { t, type UnwrapSchema } from 'elysia'

export const ActionRotateencryptionkeyModel = {
  GET_RotateEncryptionKeyQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('RotateEncryptionKey'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_RotateEncryptionKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RotateEncryptionKeyQuery: t.Object({
    Action: t.Literal('RotateEncryptionKey'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_RotateEncryptionKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRotateencryptionkeyModel = {
  [k in keyof typeof ActionRotateencryptionkeyModel]: UnwrapSchema<
    (typeof ActionRotateencryptionkeyModel)[k]
  >
}
