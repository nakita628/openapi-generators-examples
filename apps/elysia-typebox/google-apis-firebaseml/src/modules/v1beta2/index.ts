import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListModelsResponseSchema,
  ModelSchema,
  ModelStateSchema,
  OperationSchema,
  StatusSchema,
  TfLiteModelSchema,
} from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListModelsResponse: ListModelsResponseSchema,
    Model: ModelSchema,
    ModelState: ModelStateSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    TfLiteModel: TfLiteModelSchema,
  })
  .get('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firebasemlProjectsOperationsGetParams,
    query: V1beta2Model.firebasemlProjectsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'firebaseml.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firebasemlProjectsModelsDeleteParams,
    query: V1beta2Model.firebasemlProjectsModelsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a model',
      operationId: 'firebaseml.projects.models.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firebasemlProjectsModelsPatchParams,
    query: V1beta2Model.firebasemlProjectsModelsPatchQuery,
    body: 'Model',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates a model. The longrunning operation will eventually return a Model.',
      operationId: 'firebaseml.projects.models.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firebasemlProjectsModelsListParams,
    query: V1beta2Model.firebasemlProjectsModelsListQuery,
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the models',
      operationId: 'firebaseml.projects.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/models', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firebasemlProjectsModelsCreateParams,
    query: V1beta2Model.firebasemlProjectsModelsCreateQuery,
    body: 'Model',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a model in Firebase ML. The longrunning operation will eventually return a Model',
      operationId: 'firebaseml.projects.models.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
