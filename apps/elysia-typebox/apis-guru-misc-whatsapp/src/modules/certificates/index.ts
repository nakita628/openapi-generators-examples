import { Elysia, t } from 'elysia'
import { CertificatesModel } from './model'

export const certificates = new Elysia()
  .post('/certificates/external', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Certificates'],
      summary: 'Upload-Certificate',
      operationId: 'UploadCertificate',
    },
  })
  .get('/certificates/external/ca', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Certificates'],
      summary: 'Download-CA-Certificate',
      operationId: 'DownloadCaCertificate',
    },
  })
  .get('/certificates/webhooks/ca', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Certificates'],
      summary: 'Download Webhook CA Certificate',
      operationId: 'DownloadWebhookCaCertificate',
    },
  })
  .post('/certificates/webhooks/ca', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Certificates'],
      summary: 'Upload Webhook CA Certificate',
      operationId: 'UploadWebhookCaCertificate',
    },
  })
  .delete('/certificates/webhooks/ca', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Certificates'],
      summary: 'Delete Webhook CA Certificate',
      operationId: 'DeleteWebhookCaCertificate',
    },
  })
