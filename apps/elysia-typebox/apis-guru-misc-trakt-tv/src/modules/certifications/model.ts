import { t, type UnwrapSchema } from 'elysia'

export const CertificationsModel = {
  GetCertificationsParams: t.Object({
    type: t.UnionEnum(['movies', 'shows'], { default: undefined }),
  }),
  GetCertificationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type CertificationsModel = {
  [k in keyof typeof CertificationsModel]: UnwrapSchema<(typeof CertificationsModel)[k]>
}
