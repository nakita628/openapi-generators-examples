import { Elysia } from 'elysia'
import {
  CreateSearchRequestSchema,
  CreateSearchResponseSchema,
  EngineSchema,
  ListEnginesResponseSchema,
} from '../../components/schemas'
import { EnginesModel } from './model'

export const engines = new Elysia()
  .model({
    CreateSearchRequest: CreateSearchRequestSchema,
    CreateSearchResponse: CreateSearchResponseSchema,
    Engine: EngineSchema,
    ListEnginesResponse: ListEnginesResponseSchema,
  })
  .get('/engines', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListEnginesResponse' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Lists the currently available (non-finetuned) models, and provides basic information about each one such as the owner and availability.',
      operationId: 'listEngines',
    },
  })
  .get('/engines/:engine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnginesModel.retrieveEngineParams,
    response: { 200: 'Engine' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Retrieves a model instance, providing basic information about it such as the owner and availability.',
      operationId: 'retrieveEngine',
    },
  })
  .post('/engines/:engine_id/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EnginesModel.createSearchParams,
    body: 'CreateSearchRequest',
    response: { 200: 'CreateSearchResponse' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'The search endpoint computes similarity scores between provided query and documents. Documents can be passed directly to the API if there are no more than 200 of them.\n\nTo go beyond the 200 document limit, documents can be processed offline and then used for efficient retrieval at query time. When `file` is set, the search endpoint searches over all the documents in the given file and returns up to the `max_rerank` number of documents. These documents will be returned along with their search scores.\n\nThe similarity score is a positive score that usually ranges from 0 to 300 (but can sometimes go higher), where a score above 200 usually means the document is semantically similar to the query.\n',
      operationId: 'createSearch',
    },
  })
