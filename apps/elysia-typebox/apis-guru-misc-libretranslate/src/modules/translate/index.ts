import { Elysia, t } from 'elysia'
import { TranslateModel } from './model'

export const translate = new Elysia().post('/translate', ({ body }) => { throw new Error('Not implemented') }, {
  body: TranslateModel.postTranslateBody,
  response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
  detail: {
    tags: ['translate'],
    summary: 'Translate text from a language to another',
    operationId: 'postTranslate',
  },
})
