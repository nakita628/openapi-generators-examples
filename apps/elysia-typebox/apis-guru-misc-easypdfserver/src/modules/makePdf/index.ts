import { Elysia, t } from 'elysia'
import { MakePdfModel } from './model'

export const makePdf = new Elysia().post('/make-pdf', ({ body }) => { throw new Error('Not implemented') }, {
  body: MakePdfModel.postMakePdfBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'Generate a PDF from HTML or URL.', operationId: 'postMakePdf' },
})
