import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const certificatesHandler = new Hono()
  .post(
    '/certificates/external',
    describeRoute({
      deprecated: false,
      operationId: 'UploadCertificate',
      responses: { '200': { description: '' } },
      summary: 'Upload-Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/certificates/external/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadCaCertificate',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: '',
        },
      },
      summary: 'Download-CA-Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadWebhookCaCertificate',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: '',
        },
      },
      summary: 'Download Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'UploadWebhookCaCertificate',
      responses: { '200': { description: '' } },
      summary: 'Upload Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteWebhookCaCertificate',
      responses: { '200': { description: '' } },
      summary: 'Delete Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
