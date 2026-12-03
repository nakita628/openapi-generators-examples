import { Elysia } from 'elysia'
import {
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  FinalizeModelVersionSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ModelVersionInfoSchema,
  ModelVersionStatusSchema,
  RegisteredModelInfoSchema,
  UpdateModelVersionSchema,
  UpdateRegisteredModelSchema,
} from '../../components/schemas'
import { ModelsModel } from './model'

export const models = new Elysia()
  .model({
    CreateModelVersion: CreateModelVersionSchema,
    CreateRegisteredModel: CreateRegisteredModelSchema,
    FinalizeModelVersion: FinalizeModelVersionSchema,
    ListModelVersionsResponse: ListModelVersionsResponseSchema,
    ListRegisteredModelsResponse: ListRegisteredModelsResponseSchema,
    ModelVersionInfo: ModelVersionInfoSchema,
    ModelVersionStatus: ModelVersionStatusSchema,
    RegisteredModelInfo: RegisteredModelInfoSchema,
    UpdateModelVersion: UpdateModelVersionSchema,
    UpdateRegisteredModel: UpdateRegisteredModelSchema,
  })
  .get('/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModelsModel.listRegisteredModelsQuery,
    response: { 200: 'ListRegisteredModelsResponse' },
    detail: {
      tags: ['RegisteredModels'],
      summary: 'List models',
      description:
        'Gets a paginated list of all available models either under the specified parent catalog and schema, or all models stored in UC.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listRegisteredModels',
    },
  })
  .post('/models', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRegisteredModel',
    response: { 200: 'RegisteredModelInfo' },
    detail: {
      tags: ['RegisteredModels'],
      summary:
        'Create a model.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new model instance.\nWARNING: This API is experimental and will change in future versions.\n',
      operationId: 'createRegisteredModel',
    },
  })
  .get('/models/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.getRegisteredModelParams,
    query: ModelsModel.getRegisteredModelQuery,
    response: { 200: 'RegisteredModelInfo' },
    detail: {
      tags: ['RegisteredModels'],
      summary: 'Get a specified registered model',
      description: 'Gets a fully specified registered model.\n',
      operationId: 'getRegisteredModel',
    },
  })
  .delete('/models/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.deleteRegisteredModelParams,
    query: ModelsModel.deleteRegisteredModelQuery,
    response: { 200: ModelsModel.deleteRegisteredModelResponse200 },
    detail: {
      tags: ['RegisteredModels'],
      summary: 'Delete a specified registered model.',
      description:
        'Deletes a fully specified registered model. All versions of the model must have already been deleted.\n',
      operationId: 'deleteRegisteredModel',
    },
  })
  .patch('/models/:full_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.updateRegisteredModelParams,
    body: 'UpdateRegisteredModel',
    response: { 200: 'RegisteredModelInfo' },
    detail: {
      tags: ['RegisteredModels'],
      summary: 'Update a registered model',
      description: 'Updates the specified registered model.\n',
      operationId: 'updateRegisteredModel',
    },
  })
  .post('/models/versions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateModelVersion',
    response: { 200: 'ModelVersionInfo' },
    detail: {
      tags: ['ModelVersions'],
      summary: 'Create a model version.\n',
      description: 'Creates a new model version instance.\n',
      operationId: 'createModelVersion',
    },
  })
  .get('/models/:full_name/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.listModelVersionsParams,
    query: ModelsModel.listModelVersionsQuery,
    response: { 200: 'ListModelVersionsResponse' },
    detail: {
      tags: ['ModelVersions'],
      summary: 'List model versions of the specified registered model.',
      description:
        'Gets the paginated list of all available model versions under the specified registered model.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listModelVersions',
    },
  })
  .get('/models/:full_name/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.getModelVersionParams,
    response: { 200: 'ModelVersionInfo' },
    detail: {
      tags: ['ModelVersions'],
      summary: 'Get a model version',
      description: 'Gets a specific model version for a specific model.\n',
      operationId: 'getModelVersion',
    },
  })
  .delete('/models/:full_name/versions/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.deleteModelVersionParams,
    response: { 200: ModelsModel.deleteModelVersionResponse200 },
    detail: {
      tags: ['ModelVersions'],
      summary: 'Delete a model version',
      description: 'Deletes the specified model version.\n',
      operationId: 'deleteModelVersion',
    },
  })
  .patch('/models/:full_name/versions/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.updateModelVersionParams,
    body: 'UpdateModelVersion',
    response: { 200: 'ModelVersionInfo' },
    detail: {
      tags: ['ModelVersions'],
      summary: 'Update a model version',
      description: 'Updates the specified model version.\n',
      operationId: 'updateModelVersion',
    },
  })
  .patch('/models/:full_name/versions/:version/finalize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModelsModel.finalizeModelVersionParams,
    body: 'FinalizeModelVersion',
    response: { 200: 'ModelVersionInfo' },
    detail: {
      tags: ['ModelVersions'],
      summary: 'Finalize a model version',
      description: 'Finalizes the status of the specified model version.\n',
      operationId: 'finalizeModelVersion',
    },
  })
