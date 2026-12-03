import { Hono } from 'hono'
import {
  getV2CertificatesHandler,
  getV2CertificatesDownloadHandler,
  getV2CustomersCustomerIdCertificatesHandler,
  getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler,
  getV2CustomersCustomerIdCertificatesCertificateIdHandler,
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler,
  getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    getV2CertificatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/certificates/download',
    getV2CertificatesDownloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/certificates',
    getV2CustomersCustomerIdCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    getV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    getV2CustomersCustomerIdCertificatesCertificateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    getV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
