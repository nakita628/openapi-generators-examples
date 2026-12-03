import { Elysia, t } from 'elysia'
import {
  SslCertificateSchema,
  SslCertificateDetailSchema,
  SslCertificateTypeSchema,
  SslCertificateValidationLevelSchema,
  SslSubjectAltNameSchema,
  SslSubjectAltNameTypeSchema,
} from '../../components/schemas'
import { SslcertificatesModel } from './model'

export const sslcertificates = new Elysia()
  .model({
    SslCertificate: SslCertificateSchema,
    SslCertificateDetail: SslCertificateDetailSchema,
    SslCertificateType: SslCertificateTypeSchema,
    SslCertificateValidationLevel: SslCertificateValidationLevelSchema,
    SslSubjectAltName: SslSubjectAltNameSchema,
    SslSubjectAltNameType: SslSubjectAltNameTypeSchema,
  })
  .get('/sslcertificates', ({ query }) => { throw new Error('Not implemented') }, {
    query: SslcertificatesModel.GetSslCertificatesQuery,
    response: { 200: SslcertificatesModel.GetSslCertificatesResponse200 },
    detail: {
      tags: ['SSL certificates'],
      summary: 'Overview of SSL certificates',
      operationId: 'GetSslCertificates',
    },
  })
  .get('/sslcertificates/:sha1Fingerprint', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SslcertificatesModel.GetSslCertificateParams,
    query: SslcertificatesModel.GetSslCertificateQuery,
    response: { 200: 'SslCertificateDetail' },
    detail: {
      tags: ['SSL certificates'],
      summary: 'Detail of a SSL certificate',
      operationId: 'GetSslCertificate',
    },
  })
  .get('/sslcertificates/:sha1Fingerprint/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SslcertificatesModel.DownloadCertificateParams,
    query: SslcertificatesModel.DownloadCertificateQuery,
    response: { 200: SslcertificatesModel.DownloadCertificateResponse200, 400: t.Void() },
    detail: {
      tags: ['SSL certificates'],
      summary: 'Download a SSL certificate',
      description:
        'Returns the certifcate as binary data with the content-type and the filename information in the response headers.',
      operationId: 'DownloadCertificate',
    },
  })
