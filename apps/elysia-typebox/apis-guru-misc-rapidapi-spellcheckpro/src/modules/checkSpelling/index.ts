import { Elysia, t } from 'elysia'
import { CheckSpellingModel } from './model'

export const checkSpelling = new Elysia().post('/check_spelling', ({ headers, body }) => { throw new Error('Not implemented') }, {
  headers: CheckSpellingModel.checkSpellingRussianHeaders,
  body: CheckSpellingModel.checkSpellingRussianBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Check Spelling (Russian)',
    description: 'Check Spelling (Russian)',
    operationId: 'checkSpellingRussian',
  },
})
