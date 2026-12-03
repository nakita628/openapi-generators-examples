import { Elysia, t } from 'elysia'
import { LanguagesSchema } from '../../components/schemas'
import { LanguagesModel } from './model'

export const languages = new Elysia()
  .model({ Languages: LanguagesSchema })
  .get('/languages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LanguagesModel.getLanguagesQuery,
    headers: LanguagesModel.getLanguagesHeaders,
    response: { 200: 'Languages', 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Lists available dictionaries',
      description:
        'Returns a list of monolingual and bilingual language datasets available in the API\n',
      operationId: 'getLanguages',
    },
  })
