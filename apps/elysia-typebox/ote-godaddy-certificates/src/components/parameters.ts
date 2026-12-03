import { t } from 'elysia'

export const CertificateIdParamsSchema = t.String()

export const CustomerIdParamsSchema = t.String()

export const DomainParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({
  format: 'integer-positive',
  maximum: 9007199254740991,
})

export const OffsetParamsSchema = t.Integer({
  format: 'integer-positive',
  maximum: 9007199254740991,
})
