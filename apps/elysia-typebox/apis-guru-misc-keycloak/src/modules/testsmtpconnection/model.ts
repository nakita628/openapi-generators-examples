import { t, type UnwrapSchema } from 'elysia'

export const TestsmtpconnectionModel = {
  postByRealmTestSMTPConnectionParams: t.Object({ realm: t.String() }),
  postByRealmTestSMTPConnectionBody: t.Object({}),
} as const

export type TestsmtpconnectionModel = {
  [k in keyof typeof TestsmtpconnectionModel]: UnwrapSchema<(typeof TestsmtpconnectionModel)[k]>
}
