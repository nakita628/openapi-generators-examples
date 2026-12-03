import { Elysia } from 'elysia'
import { SearchResponseSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ SearchResponse: SearchResponseSchema })
  .get('/v1/entities:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.kgsearchEntitiesSearchQuery,
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['entities'],
      description:
        'Searches Knowledge Graph for entities that match the constraints. A list of matched entities will be returned in response, which will be in JSON-LD format and compatible with http://schema.org',
      operationId: 'kgsearch.entities.search',
    },
  })
