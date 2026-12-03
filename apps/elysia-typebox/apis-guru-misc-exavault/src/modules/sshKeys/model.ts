import { t, type UnwrapSchema } from 'elysia'

export const SshKeysModel = {
  getSSHKeysListQuery: t.Object({
    userId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSSHKeysListHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addSSHKeyHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addSSHKeyBody: t.Object(
    {
      publicKey: t.String({
        description:
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
      }),
      userId: t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the user to assign the new key to. ',
      }),
    },
    { title: 'AddSSHKeyRequestBody' },
  ),
  getSSHKeyParams: t.Object({ id: t.String() }),
  getSSHKeyHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteSSHKeyParams: t.Object({ id: t.String() }),
  deleteSSHKeyHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
} as const

export type SshKeysModel = {
  [k in keyof typeof SshKeysModel]: UnwrapSchema<(typeof SshKeysModel)[k]>
}
