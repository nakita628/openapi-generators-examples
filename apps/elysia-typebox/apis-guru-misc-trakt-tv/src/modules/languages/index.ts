import { Elysia, t } from 'elysia'
import { LanguagesModel } from './model'

export const languages = new Elysia().get('/languages/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
  params: LanguagesModel.GetLanguagesParams,
  headers: LanguagesModel.GetLanguagesHeaders,
  response: { 200: t.Void() },
  detail: {
    tags: ['Languages'],
    summary: 'Get languages',
    description: 'Get a list of all langauges, including names and codes.',
    operationId: 'Get languages',
  },
})
