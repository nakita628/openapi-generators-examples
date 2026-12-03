import { t, type UnwrapSchema } from 'elysia'
import { SshKeySchema } from '../../components/schemas'

export const SshKeyModel = {
  getSshKeyParams: t.Object({ name: t.String() }),
  deleteSshKeyParams: t.Object({ name: t.String() }),
  listSshKeysResponse200: t.Object({ 'ssh-keys': t.Optional(t.Array(SshKeySchema)) }),
  registerSshKeyBody: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$',
      description: 'SSH key name',
    }),
    'public-key': t.String({ description: 'Public key value' }),
  }),
} as const

export type SshKeyModel = { [k in keyof typeof SshKeyModel]: UnwrapSchema<(typeof SshKeyModel)[k]> }
