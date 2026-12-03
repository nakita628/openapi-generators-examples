import { t, type UnwrapSchema } from 'elysia'

export const TestldapconnectionModel = {
  postByRealmTestLDAPConnectionParams: t.Object({ realm: t.String() }),
} as const

export type TestldapconnectionModel = {
  [k in keyof typeof TestldapconnectionModel]: UnwrapSchema<(typeof TestldapconnectionModel)[k]>
}
