import { Elysia, t } from 'elysia'
import { PortainerSSLSettingsSchema, SslSslUpdatePayloadSchema } from '../../components/schemas'
import { SslModel } from './model'

export const ssl = new Elysia()
  .model({
    PortainerSSLSettings: PortainerSSLSettingsSchema,
    SslSslUpdatePayload: SslSslUpdatePayloadSchema,
  })
  .get('/ssl', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PortainerSSLSettings', 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ssl'],
      summary: 'Inspect the ssl settings',
      description: 'Retrieve the ssl settings.\n**Access policy**: administrator',
      operationId: 'SSLInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/ssl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SslSslUpdatePayload',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['ssl'],
      summary: 'Update the ssl settings',
      description: 'Update the ssl settings.\n**Access policy**: administrator',
      operationId: 'SSLUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
