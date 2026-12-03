import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  StopwordsSetRetrieveSchemaSchema,
  StopwordsSetSchemaSchema,
  StopwordsSetUpsertSchemaSchema,
  StopwordsSetsRetrieveAllSchemaSchema,
} from '../../components/schemas'
import { StopwordsModel } from './model'

export const stopwords = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    StopwordsSetRetrieveSchema: StopwordsSetRetrieveSchemaSchema,
    StopwordsSetSchema: StopwordsSetSchemaSchema,
    StopwordsSetUpsertSchema: StopwordsSetUpsertSchemaSchema,
    StopwordsSetsRetrieveAllSchema: StopwordsSetsRetrieveAllSchemaSchema,
  })
  .get('/stopwords', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StopwordsSetsRetrieveAllSchema' },
    detail: {
      tags: ['stopwords'],
      summary: 'Retrieves all stopwords sets.',
      description: 'Retrieve the details of all stopwords sets',
      operationId: 'retrieveStopwordsSets',
    },
  })
  .get('/stopwords/:setId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StopwordsModel.retrieveStopwordsSetParams,
    response: { 200: 'StopwordsSetRetrieveSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['stopwords'],
      summary: 'Retrieves a stopwords set.',
      description: "Retrieve the details of a stopwords set, given it's name.",
      operationId: 'retrieveStopwordsSet',
    },
  })
  .put('/stopwords/:setId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StopwordsModel.upsertStopwordsSetParams,
    body: 'StopwordsSetUpsertSchema',
    response: { 200: 'StopwordsSetSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['stopwords'],
      summary: 'Upserts a stopwords set.',
      description:
        'When an analytics rule is created, we give it a name and describe the type, the source collections and the destination collection.',
      operationId: 'upsertStopwordsSet',
    },
  })
  .delete('/stopwords/:setId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StopwordsModel.deleteStopwordsSetParams,
    response: { 200: StopwordsModel.deleteStopwordsSetResponse200, 404: 'ApiResponse' },
    detail: {
      tags: ['stopwords'],
      summary: 'Delete a stopwords set.',
      description: "Permanently deletes a stopwords set, given it's name.",
      operationId: 'deleteStopwordsSet',
    },
  })
