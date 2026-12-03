import { Elysia, t } from 'elysia'
import { LanguagesModel } from './model'

export const languages = new Elysia().get('/languages', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['translate'],
    summary: 'Retrieve list of supported languages',
    operationId: 'getLanguages',
  },
})
