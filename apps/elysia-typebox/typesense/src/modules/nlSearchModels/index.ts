import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  NLSearchModelBaseSchema,
  NLSearchModelCreateSchemaSchema,
  NLSearchModelDeleteSchemaSchema,
  NLSearchModelSchemaSchema,
} from '../../components/schemas'
import { NlSearchModelsModel } from './model'

export const nlSearchModels = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    NLSearchModelBase: NLSearchModelBaseSchema,
    NLSearchModelCreateSchema: NLSearchModelCreateSchemaSchema,
    NLSearchModelDeleteSchema: NLSearchModelDeleteSchemaSchema,
    NLSearchModelSchema: NLSearchModelSchemaSchema,
  })
  .get('/nl_search_models', () => { throw new Error('Not implemented') }, {
    response: { 200: NlSearchModelsModel.retrieveAllNLSearchModelsResponse200 },
    detail: {
      tags: ['nl_search_models'],
      summary: 'List all NL search models',
      description: 'Retrieve all NL search models.',
      operationId: 'retrieveAllNLSearchModels',
    },
  })
  .post('/nl_search_models', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NLSearchModelCreateSchema',
    response: { 201: 'NLSearchModelSchema', 400: 'ApiResponse' },
    detail: {
      tags: ['nl_search_models'],
      summary: 'Create a NL search model',
      description: 'Create a new NL search model.',
      operationId: 'createNLSearchModel',
    },
  })
  .get('/nl_search_models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NlSearchModelsModel.retrieveNLSearchModelParams,
    response: { 200: 'NLSearchModelSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['nl_search_models'],
      summary: 'Retrieve a NL search model',
      description: 'Retrieve a specific NL search model by its ID.',
      operationId: 'retrieveNLSearchModel',
    },
  })
  .put('/nl_search_models/:modelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NlSearchModelsModel.updateNLSearchModelParams,
    body: 'NLSearchModelCreateSchema',
    response: { 200: 'NLSearchModelSchema', 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['nl_search_models'],
      summary: 'Update a NL search model',
      description: 'Update an existing NL search model.',
      operationId: 'updateNLSearchModel',
    },
  })
  .delete('/nl_search_models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NlSearchModelsModel.deleteNLSearchModelParams,
    response: { 200: 'NLSearchModelDeleteSchema', 404: 'ApiResponse' },
    detail: {
      tags: ['nl_search_models'],
      summary: 'Delete a NL search model',
      description: 'Delete a specific NL search model by its ID.',
      operationId: 'deleteNLSearchModel',
    },
  })
