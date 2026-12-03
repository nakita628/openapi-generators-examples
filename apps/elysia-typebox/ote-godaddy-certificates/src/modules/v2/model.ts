import { t, type UnwrapSchema } from 'elysia'
import { CertificateSchema, DomainVerificationSummarySchema } from '../../components/schemas'

export const V2Model = {
  certificate_get_entitlementQuery: t.Object({
    entitlementId: t.String(),
    latest: t.Optional(t.Boolean({ default: true })),
  }),
  certificate_get_entitlementResponse200: t.Array(CertificateSchema),
  certificate_download_entitlementQuery: t.Object({ entitlementId: t.String() }),
  getCustomerCertificatesByCustomerIdParams: t.Object({ customerId: t.String() }),
  getCustomerCertificatesByCustomerIdQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'integer-positive', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'integer-positive', maximum: 9007199254740991 })),
  }),
  getAcmeExternalAccountBindingParams: t.Object({ customerId: t.String() }),
  getCertificateDetailByCertIdentifierParams: t.Object({
    customerId: t.String(),
    certificateId: t.String(),
  }),
  getDomainInformationByCertificateIdParams: t.Object({
    customerId: t.String(),
    certificateId: t.String(),
  }),
  getDomainInformationByCertificateIdResponse200: t.Array(DomainVerificationSummarySchema),
  getDomainDetailsByDomainParams: t.Object({
    customerId: t.String(),
    certificateId: t.String(),
    domain: t.String(),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
