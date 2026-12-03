import { t, type UnwrapSchema } from 'elysia'
import { SslCertificatesCertificateInformationSchema } from '../../components/schemas'

export const SslModel = {
  sslCertificatesResponse200: t.Array(SslCertificatesCertificateInformationSchema),
} as const

export type SslModel = { [k in keyof typeof SslModel]: UnwrapSchema<(typeof SslModel)[k]> }
