import { Elysia, t } from 'elysia'
import { DetectModel } from './model'

export const detect = new Elysia().post('/detect', ({ body }) => { throw new Error('Not implemented') }, {
  body: DetectModel.postDetectBody,
  response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
  detail: {
    tags: ['translate'],
    summary: 'Detect the language of a single text',
    operationId: 'postDetect',
  },
})
