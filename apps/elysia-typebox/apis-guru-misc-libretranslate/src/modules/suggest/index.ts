import { Elysia, t } from 'elysia'
import { SuggestModel } from './model'

export const suggest = new Elysia().post('/suggest', ({ body }) => { throw new Error('Not implemented') }, {
  body: SuggestModel.postSuggestBody,
  response: { 200: t.Void(), 403: t.Void() },
  detail: {
    tags: ['feedback'],
    summary: 'Submit a suggestion to improve a translation',
    operationId: 'postSuggest',
  },
})
