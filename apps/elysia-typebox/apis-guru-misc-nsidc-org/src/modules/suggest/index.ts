import { Elysia, t } from 'elysia'
import { SuggestModel } from './model'

export const suggest = new Elysia().get('/suggest', ({ query }) => { throw new Error('Not implemented') }, {
  query: SuggestModel.idQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: ['SwaggerDocs'],
    summary: 'Suggest search terms based on a partial query',
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
    operationId: 'id',
  },
})
