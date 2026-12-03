import { Elysia, t } from 'elysia'
import { LanguagesModel } from './model'

export const languages = new Elysia().get('/languages', ({ query }) => { throw new Error('Not implemented') }, {
  query: LanguagesModel.get_languagesQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Videos\\Languages'],
    summary: 'Get all languages',
    operationId: 'get_languages',
  },
})
