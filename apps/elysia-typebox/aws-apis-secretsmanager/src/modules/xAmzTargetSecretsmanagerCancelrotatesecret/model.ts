import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSecretsmanagerCancelrotatesecretModel = {
  CancelRotateSecretHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('secretsmanager.CancelRotateSecret'),
  }),
} as const

export type XAmzTargetSecretsmanagerCancelrotatesecretModel = {
  [k in keyof typeof XAmzTargetSecretsmanagerCancelrotatesecretModel]: UnwrapSchema<
    (typeof XAmzTargetSecretsmanagerCancelrotatesecretModel)[k]
  >
}
