import { Elysia, t } from 'elysia'
import { OpensearchdescriptionModel } from './model'

export const opensearchdescription = new Elysia().get('/OpenSearchDescription', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['SwaggerDocs'],
    summary: "Describes the web interface of NSIDC's data search engine",
    operationId: 'opensearch description',
  },
})
