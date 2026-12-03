import { Elysia, t } from 'elysia'
import { Base64Model } from './model'

export const base64 = new Elysia().get('/base64/:value', ({ params }) => { throw new Error('Not implemented') }, {
  params: Base64Model.getBase64ByValueParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['Dynamic data'],
    summary: 'Decodes base64url-encoded string.',
    operationId: 'getBase64ByValue',
  },
})
