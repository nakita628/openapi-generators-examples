import { Elysia } from 'elysia'
import { LanguagesModel } from './model'

export const languages = new Elysia().get('/languages', () => { throw new Error('Not implemented') }, {
  response: { 200: LanguagesModel.getLanguagesResponse200 },
  detail: {
    tags: ['tmdb'],
    summary: 'Languages supported by TMDB',
    description: 'Returns a list of languages in a JSON object.',
    operationId: 'getLanguages',
  },
})
