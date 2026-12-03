import { Elysia, t } from 'elysia'
import { SolrResponseSchema } from '../../components/schemas'
import { SelectModel } from './model'

export const select = new Elysia()
  .model({ SolrResponse: SolrResponseSchema })
  .get('/select', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelectModel.solrquery_getQuery,
    response: {
      200: 'SolrResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      415: t.Void(),
      500: t.Void(),
      503: t.Void(),
      510: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Apache Solr powered search',
      description:
        'GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.',
      operationId: 'solrquery_get',
    },
  })
  .post('/select', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SelectModel.solrquery_postQuery,
    body: SelectModel.solrquery_postBody,
    response: {
      200: 'SolrResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      415: t.Void(),
      500: t.Void(),
      503: t.Void(),
      510: t.Void(),
    },
    detail: {
      tags: ['Search'],
      summary: 'Apache Solr powered search',
      description:
        'POST is more complex to use, but also allows for much for complex and lengthy queries.',
      operationId: 'solrquery_post',
    },
  })
