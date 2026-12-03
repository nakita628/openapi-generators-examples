import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CertificateBundleSchema,
  CertificateDetailV2Schema,
  CertificateSchema,
  CertificateSummariesV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ExternalAccountBindingSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Certificates: t.procedure
    .input(type({ entitlementId: 'string', 'latest?': 'boolean' }))
    .output(type(CertificateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CertificatesDownload: t.procedure
    .input(type({ entitlementId: 'string' }))
    .output(CertificateBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificates: t.procedure
    .input(type({ customerId: 'string', 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .output(CertificateSummariesV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding: t.procedure
    .input(type({ customerId: 'string' }))
    .output(ExternalAccountBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateId: t.procedure
    .input(type({ customerId: 'string', certificateId: 'string' }))
    .output(CertificateDetailV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications: t.procedure
    .input(type({ customerId: 'string', certificateId: 'string' }))
    .output(type(DomainVerificationSummarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain: t.procedure
    .input(type({ customerId: 'string', certificateId: 'string', domain: 'string' }))
    .output(DomainVerificationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
