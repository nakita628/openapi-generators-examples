import { t, type UnwrapSchema } from 'elysia'

export const DbaasCaCertificateModel = {
  getDbaasCaCertificateResponse200: t.Object({ certificate: t.Optional(t.String()) }),
} as const

export type DbaasCaCertificateModel = {
  [k in keyof typeof DbaasCaCertificateModel]: UnwrapSchema<(typeof DbaasCaCertificateModel)[k]>
}
