import { Elysia, t } from 'elysia'
import { UploadModel } from './model'

export const upload = new Elysia().post('/upload/tls/:certificate', ({ params, body }) => { throw new Error('Not implemented') }, {
  params: UploadModel.UploadTLSParams,
  body: UploadModel.UploadTLSBody,
  response: { 204: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['upload'],
    summary: 'Upload TLS files',
    description:
      'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
    operationId: 'UploadTLS',
    security: [{ ApiKeyAuth: [] }, { jwt: [] }],
  },
})
