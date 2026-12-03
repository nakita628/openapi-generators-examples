import { t, type UnwrapSchema } from 'elysia'

export const CredentialRegistratorsModel = {
  getByRealmCredentialRegistratorsParams: t.Object({ realm: t.String() }),
  getByRealmCredentialRegistratorsResponse2XX: t.Array(t.String()),
} as const

export type CredentialRegistratorsModel = {
  [k in keyof typeof CredentialRegistratorsModel]: UnwrapSchema<
    (typeof CredentialRegistratorsModel)[k]
  >
}
