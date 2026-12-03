import { t, type UnwrapSchema } from 'elysia'

export const CertificateModel = {
  getCertificateByTypeParams: t.Object({ type: t.String() }),
  getCertificateByTypeQuery: t.Object({ expand: t.Optional(t.String()) }),
} as const

export type CertificateModel = {
  [k in keyof typeof CertificateModel]: UnwrapSchema<(typeof CertificateModel)[k]>
}
