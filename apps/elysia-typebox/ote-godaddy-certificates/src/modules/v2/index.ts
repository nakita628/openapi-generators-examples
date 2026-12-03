import { Elysia, t } from 'elysia'
import {
  CertificateSchema,
  CertificateAddressSchema,
  CertificateBundleSchema,
  CertificateContactSchema,
  CertificateDetailV2Schema,
  CertificateOrganizationSchema,
  CertificateSummariesV2Schema,
  CertificateSummaryV2Schema,
  DomainVerificationDetailSchema,
  DomainVerificationSummarySchema,
  ErrorSchema,
  ErrorFieldSchema,
  ExternalAccountBindingSchema,
  JurisdictionOfIncorporationSchema,
  PEMCertificatesSchema,
  PaginationSchema,
  SubjectAlternativeNameDetailsSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateAddress: CertificateAddressSchema,
    CertificateBundle: CertificateBundleSchema,
    CertificateContact: CertificateContactSchema,
    CertificateDetailV2: CertificateDetailV2Schema,
    CertificateOrganization: CertificateOrganizationSchema,
    CertificateSummariesV2: CertificateSummariesV2Schema,
    CertificateSummaryV2: CertificateSummaryV2Schema,
    DomainVerificationDetail: DomainVerificationDetailSchema,
    DomainVerificationSummary: DomainVerificationSummarySchema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ExternalAccountBinding: ExternalAccountBindingSchema,
    JurisdictionOfIncorporation: JurisdictionOfIncorporationSchema,
    PEMCertificates: PEMCertificatesSchema,
    Pagination: PaginationSchema,
    SubjectAlternativeNameDetails: SubjectAlternativeNameDetailsSchema,
  })
  .get('/v2/certificates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.certificate_get_entitlementQuery,
    response: {
      200: V2Model.certificate_get_entitlementResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Search for certificate details by entitlement',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificates associated to an entitlement.',
      operationId: 'certificate_get_entitlement',
    },
  })
  .get('/v2/certificates/download', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.certificate_download_entitlementQuery,
    response: {
      200: 'CertificateBundle',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Download certificate by entitlement',
      operationId: 'certificate_download_entitlement',
    },
  })
  .get('/v2/customers/:customerId/certificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCustomerCertificatesByCustomerIdParams,
    query: V2Model.getCustomerCertificatesByCustomerIdQuery,
    response: {
      200: 'CertificateSummariesV2',
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['v2'],
      summary: "Retrieve customer's certificates",
      description:
        'This method can be used to retrieve a list of certificates for a specified customer. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getCustomerCertificatesByCustomerId',
    },
  })
  .get('/v2/customers/:customerId/certificates/acme/externalAccountBinding', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getAcmeExternalAccountBindingParams,
    response: {
      200: 'ExternalAccountBinding',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['v2'],
      summary: 'Retrieves the external account binding for the specified customer',
      description:
        'Use this endpoint to retrieve a key identifier and Hash-based Message Authentication Code (HMAC) key for Automated Certificate Management Environment (ACME) External Account Binding (EAB). These credentials can be used with an ACME client that supports EAB (ex. CertBot) to automate the issuance request and deployment of DV SSL certificates',
      operationId: 'getAcmeExternalAccountBinding',
    },
  })
  .get('/v2/customers/:customerId/certificates/:certificateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCertificateDetailByCertIdentifierParams,
    response: {
      200: 'CertificateDetailV2',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['v2'],
      summary: 'Retrieve individual certificate details',
      description:
        'Once the certificate order has been created, this method can be used to check the status of the certificate. This method can also be used to retrieve details of the certificate. <ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getCertificateDetailByCertIdentifier',
    },
  })
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getDomainInformationByCertificateIdParams,
      response: {
        200: V2Model.getDomainInformationByCertificateIdResponse200,
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        422: t.Void(),
        429: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['v2'],
        summary: 'Retrieve domain verification status',
        description:
          'This method can be used to retrieve the domain verification status for a certificate request.<ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>"',
        operationId: 'getDomainInformationByCertificateId',
      },
    },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getDomainDetailsByDomainParams,
      response: {
        200: 'DomainVerificationDetail',
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        422: t.Void(),
        429: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['v2'],
        summary: 'Retrieve detailed information for supplied domain',
        description:
          'Retrieve detailed information for supplied domain, including domain verification details and Certificate Authority Authorization (CAA) verification details. <ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
        operationId: 'getDomainDetailsByDomain',
      },
    },
  )
