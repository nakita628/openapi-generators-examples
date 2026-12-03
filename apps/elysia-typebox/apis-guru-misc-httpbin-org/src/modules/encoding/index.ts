import { Elysia, t } from 'elysia'
import { EncodingModel } from './model'

export const encoding = new Elysia().get('/encoding/utf8', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Response formats'],
    summary: 'Returns a UTF-8 encoded body.',
    operationId: 'getEncodingUtf8',
  },
})
