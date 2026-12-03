import { Elysia, t } from 'elysia'
import {
  AdditionalValidationAttributeSchema,
  CreateSslCertificateRequestSchema,
  SslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
  SslCertificateRequestValidationSchema,
  SslCertificateRequestValidationTypeSchema,
  SslCertificateTypeSchema,
  SslCertificateValidationLevelSchema,
  SslCertificateVendorSchema,
  SslSubjectAltNameSchema,
  SslSubjectAltNameTypeSchema,
} from '../../components/schemas'
import { SslcertificaterequestsModel } from './model'

export const sslcertificaterequests = new Elysia()
  .model({
    AdditionalValidationAttribute: AdditionalValidationAttributeSchema,
    CreateSslCertificateRequest: CreateSslCertificateRequestSchema,
    SslCertificateRequest: SslCertificateRequestSchema,
    SslCertificateRequestDetail: SslCertificateRequestDetailSchema,
    SslCertificateRequestValidation: SslCertificateRequestValidationSchema,
    SslCertificateRequestValidationType: SslCertificateRequestValidationTypeSchema,
    SslCertificateType: SslCertificateTypeSchema,
    SslCertificateValidationLevel: SslCertificateValidationLevelSchema,
    SslCertificateVendor: SslCertificateVendorSchema,
    SslSubjectAltName: SslSubjectAltNameSchema,
    SslSubjectAltNameType: SslSubjectAltNameTypeSchema,
  })
  .get('/sslcertificaterequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: SslcertificaterequestsModel.GetSslCertificateRequestsQuery,
    response: { 200: SslcertificaterequestsModel.GetSslCertificateRequestsResponse200 },
    detail: {
      tags: ['SSL certificate requests'],
      summary: 'Overview of SSL certificate requests',
      operationId: 'GetSslCertificateRequests',
    },
  })
  .post('/sslcertificaterequests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSslCertificateRequest',
    response: { 201: t.Void() },
    detail: {
      tags: ['SSL certificate requests'],
      summary: 'Add a SSL certificate request',
      description:
        'Executing this method causes the purchase of a paying product.<br />\r\nLog on to our website to see your current (renewal) prices or contact our Sales department.<br />\r\nPlease note that promotional pricing does not apply for purchases made through our API.',
      operationId: 'AddSslCertificateRequest',
    },
  })
  .get('/sslcertificaterequests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SslcertificaterequestsModel.GetSslCertificateRequestParams,
    response: { 200: 'SslCertificateRequestDetail', 303: t.Void(), 410: t.Void() },
    detail: {
      tags: ['SSL certificate requests'],
      summary: 'Detail of a SSL certificate request',
      operationId: 'GetSslCertificateRequest',
    },
  })
  .put('/sslcertificaterequests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SslcertificaterequestsModel.VerifySslCertificateRequestDomainValidationsParams,
    response: { 202: t.Void(), 303: t.Void(), 410: t.Void() },
    detail: {
      tags: ['SSL certificate requests'],
      summary: 'Verify the SSL certificate request domain validations',
      operationId: 'VerifySslCertificateRequestDomainValidations',
    },
  })
