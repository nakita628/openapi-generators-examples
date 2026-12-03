import { Elysia, t } from 'elysia'
import { TranslateFileModel } from './model'

export const translateFile = new Elysia().post('/translate_file', ({ body }) => { throw new Error('Not implemented') }, {
  body: TranslateFileModel.postTranslate_fileBody,
  response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
  detail: {
    tags: ['translate'],
    summary: 'Translate file from a language to another',
    operationId: 'postTranslate_file',
  },
})
