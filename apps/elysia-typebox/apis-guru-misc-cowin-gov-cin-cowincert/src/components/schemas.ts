import { t } from 'elysia'

export const CertificateRequestSchema = t.Object({
  beneficiaryId: t.Optional(t.String()),
  mobile: t.Optional(t.String()),
})
