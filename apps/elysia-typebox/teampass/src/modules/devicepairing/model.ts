import { t, type UnwrapSchema } from 'elysia'

export const DevicepairingModel = {
  devicePairingCredentialStatusBody: t.Object({ token: t.String({ pattern: '^[a-f0-9]{64}$' }) }),
  devicePairingCredentialStatusResponse200: t.Object({
    credential_id: t.Integer({ maximum: 9007199254740991 }),
    state: t.UnionEnum(['active', 'pending', 'suspended', 'invalidated'], { default: undefined }),
    reason: t.Union([
      t.Union([
        t.Null(),
        t.Literal('revoked'),
        t.Literal('expired'),
        t.Literal('access_removed'),
        t.Literal('keys_changed'),
        t.Literal('not_confirmed'),
      ]),
      t.Null(),
    ]),
    expires_at: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    server_time: t.Integer({ maximum: 9007199254740991 }),
    server_url: t.String({ format: 'uri' }),
  }),
} as const

export type DevicepairingModel = {
  [k in keyof typeof DevicepairingModel]: UnwrapSchema<(typeof DevicepairingModel)[k]>
}
