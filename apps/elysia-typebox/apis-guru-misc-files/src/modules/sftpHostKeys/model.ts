import { t, type UnwrapSchema } from 'elysia'
import { SftpHostKeyEntitySchema } from '../../components/schemas'

export const SftpHostKeysModel = {
  GetSftpHostKeysQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetSftpHostKeysResponse200: t.Array(SftpHostKeyEntitySchema),
  PostSftpHostKeysBody: t.Form({
    name: t.Optional(t.String({ description: 'The friendly name of this SFTP Host Key.' })),
    private_key: t.Optional(t.String({ description: 'The private key data.' })),
  }),
  GetSftpHostKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteSftpHostKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchSftpHostKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchSftpHostKeysIdBody: t.Form({
    name: t.Optional(t.String({ description: 'The friendly name of this SFTP Host Key.' })),
    private_key: t.Optional(t.String({ description: 'The private key data.' })),
  }),
} as const

export type SftpHostKeysModel = {
  [k in keyof typeof SftpHostKeysModel]: UnwrapSchema<(typeof SftpHostKeysModel)[k]>
}
