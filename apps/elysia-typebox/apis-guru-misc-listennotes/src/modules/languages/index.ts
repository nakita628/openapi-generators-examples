import { Elysia, t } from 'elysia'
import { GetLanguagesResponseSchema } from '../../components/schemas'
import { LanguagesModel } from './model'

export const languages = new Elysia()
  .model({ GetLanguagesResponse: GetLanguagesResponseSchema })
  .get('/languages', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: LanguagesModel.getLanguagesHeaders,
    response: { 200: 'GetLanguagesResponse', 401: t.Void(), 429: t.Void(), '5XX': t.Void() },
    detail: {
      tags: ['Directory API'],
      summary: 'Fetch a list of supported languages for podcasts',
      description:
        'Get a list of languages that are supported in Listen Notes database. You can use the language string as query parameter in `GET /search`.\n',
      operationId: 'getLanguages',
    },
  })
