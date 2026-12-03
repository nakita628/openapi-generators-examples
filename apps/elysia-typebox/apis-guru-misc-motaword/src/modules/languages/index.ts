import { Elysia } from 'elysia'
import { LanguageSchema } from '../../components/schemas'
import { LanguagesModel } from './model'

export const languages = new Elysia()
  .model({ Language: LanguageSchema })
  .get('/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: LanguagesModel.getLanguagesResponse200 },
    detail: {
      tags: ['Static'],
      summary: 'List of supported languages',
      description: 'Get a list of supported languages',
      operationId: 'getLanguages',
    },
  })
