import { Elysia } from 'elysia'
import {
  DeleteModelResponseSchema,
  ListModelsResponseSchema,
  ModelSchema,
} from '../../components/schemas'
import { ModelsModel } from './model'

export const models = new Elysia()
  .model({
    DeleteModelResponse: DeleteModelResponseSchema,
    ListModelsResponse: ListModelsResponseSchema,
    Model: ModelSchema,
  })
  .get('/models', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Lists the currently available models, and provides basic information about each one such as the owner and availability.',
      operationId: 'listModels',
    },
  })
  .get('/models/:model', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.retrieveModelParams,
    response: { 200: 'Model' },
    detail: {
      tags: ['OpenAI'],
      summary:
        'Retrieves a model instance, providing basic information about the model such as the owner and permissioning.',
      operationId: 'retrieveModel',
    },
  })
  .delete('/models/:model', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.deleteModelParams,
    response: { 200: 'DeleteModelResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Delete a fine-tuned model. You must have the Owner role in your organization.',
      operationId: 'deleteModel',
    },
  })
