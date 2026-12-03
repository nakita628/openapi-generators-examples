import { Elysia } from 'elysia'
import {
  DataBundleSchema,
  DataBundlesSchema,
  EmptySchema,
  ErrorSchema,
  ModelSchema,
  ModelsSchema,
  PatchDataBundleIdSchema,
  PatchModelIdSchema,
  PatchTrainingIdSchema,
  PostDataBundlesSchema,
  PostModelsSchema,
  PostTrainingsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../../components/schemas'
import { ModelsModel } from './model'

export const models = new Elysia()
  .model({
    DataBundle: DataBundleSchema,
    DataBundles: DataBundlesSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    Model: ModelSchema,
    Models: ModelsSchema,
    PatchDataBundleId: PatchDataBundleIdSchema,
    PatchModelId: PatchModelIdSchema,
    PatchTrainingId: PatchTrainingIdSchema,
    PostDataBundles: PostDataBundlesSchema,
    PostModels: PostModelsSchema,
    PostTrainings: PostTrainingsSchema,
    Training: TrainingSchema,
    Trainings: TrainingsSchema,
  })
  .get('/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModelsModel.getModelsQuery,
    response: {
      200: 'Models',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getModels',
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    },
  })
  .post('/models', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ModelsModel.postModelsHeaders,
    body: 'PostModels',
    response: {
      200: 'Model',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postModels',
      security: [{ OAuth2: ['api.lucidtech.ai/models:write'] }],
    },
  })
  .options('/models', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModels' },
  })
  .get('/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.getModelsByModelIdParams,
    response: {
      200: 'Model',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getModelsByModelId',
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    },
  })
  .delete('/models/:modelId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.deleteModelsByModelIdParams,
    response: {
      200: 'Model',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteModelsByModelId',
      security: [{ OAuth2: ['api.lucidtech.ai/models:read'] }],
    },
  })
  .options('/models/:modelId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.optionsModelsByModelIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModelsByModelId' },
  })
  .patch('/models/:modelId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.patchModelsByModelIdParams,
    headers: ModelsModel.patchModelsByModelIdHeaders,
    body: 'PatchModelId',
    response: {
      200: 'Model',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchModelsByModelId',
      security: [{ OAuth2: ['api.lucidtech.ai/models:write'] }],
    },
  })
  .get('/models/:modelId/dataBundles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.getModelsByModelIdDataBundlesParams,
    query: ModelsModel.getModelsByModelIdDataBundlesQuery,
    response: {
      200: 'DataBundles',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getModelsByModelIdDataBundles',
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:read'] }],
    },
  })
  .post('/models/:modelId/dataBundles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.postModelsByModelIdDataBundlesParams,
    headers: ModelsModel.postModelsByModelIdDataBundlesHeaders,
    body: 'PostDataBundles',
    response: {
      200: 'DataBundle',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postModelsByModelIdDataBundles',
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:write'] }],
    },
  })
  .options('/models/:modelId/dataBundles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.optionsModelsByModelIdDataBundlesParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModelsByModelIdDataBundles' },
  })
  .delete('/models/:modelId/dataBundles/:dataBundleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.deleteModelsByModelIdDataBundlesByDataBundleIdParams,
    response: {
      200: 'DataBundle',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: { tags: [], operationId: 'deleteModelsByModelIdDataBundlesByDataBundleId' },
  })
  .options('/models/:modelId/dataBundles/:dataBundleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.optionsModelsByModelIdDataBundlesByDataBundleIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModelsByModelIdDataBundlesByDataBundleId' },
  })
  .patch('/models/:modelId/dataBundles/:dataBundleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.patchModelsByModelIdDataBundlesByDataBundleIdParams,
    headers: ModelsModel.patchModelsByModelIdDataBundlesByDataBundleIdHeaders,
    body: 'PatchDataBundleId',
    response: {
      200: 'DataBundle',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchModelsByModelIdDataBundlesByDataBundleId',
      security: [{ OAuth2: ['api.lucidtech.ai/databundles:write'] }],
    },
  })
  .get('/models/:modelId/trainings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.getModelsByModelIdTrainingsParams,
    query: ModelsModel.getModelsByModelIdTrainingsQuery,
    response: {
      200: 'Trainings',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getModelsByModelIdTrainings',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:read'] }],
    },
  })
  .post('/models/:modelId/trainings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.postModelsByModelIdTrainingsParams,
    headers: ModelsModel.postModelsByModelIdTrainingsHeaders,
    body: 'PostTrainings',
    response: {
      200: 'Training',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postModelsByModelIdTrainings',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:write'] }],
    },
  })
  .options('/models/:modelId/trainings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.optionsModelsByModelIdTrainingsParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModelsByModelIdTrainings' },
  })
  .options('/models/:modelId/trainings/:trainingId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.optionsModelsByModelIdTrainingsByTrainingIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsModelsByModelIdTrainingsByTrainingId' },
  })
  .patch('/models/:modelId/trainings/:trainingId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.patchModelsByModelIdTrainingsByTrainingIdParams,
    headers: ModelsModel.patchModelsByModelIdTrainingsByTrainingIdHeaders,
    body: 'PatchTrainingId',
    response: {
      200: 'Training',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchModelsByModelIdTrainingsByTrainingId',
      security: [{ OAuth2: ['api.lucidtech.ai/predictions:write'] }],
    },
  })
