import { t, type UnwrapSchema } from 'elysia'

export const SshKeysModel = {
  findSSHKeysQuery: t.Object({
    search: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
  }),
  createSSHKeyQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findSSHKeyByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  findSSHKeyByIdQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  updateSSHKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateSSHKeyQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  deleteSSHKeyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SshKeysModel = {
  [k in keyof typeof SshKeysModel]: UnwrapSchema<(typeof SshKeysModel)[k]>
}
