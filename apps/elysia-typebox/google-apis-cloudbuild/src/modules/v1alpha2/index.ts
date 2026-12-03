import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListWorkerPoolsResponseSchema,
  NetworkConfigSchema,
  WorkerConfigSchema,
  WorkerPoolSchema,
} from '../../components/schemas'
import { V1alpha2Model } from './model'

export const v1alpha2 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListWorkerPoolsResponse: ListWorkerPoolsResponseSchema,
    NetworkConfig: NetworkConfigSchema,
    WorkerConfig: WorkerConfigSchema,
    WorkerPool: WorkerPoolSchema,
  })
  .get('/v1alpha2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.cloudbuildProjectsWorkerPoolsGetParams,
    query: V1alpha2Model.cloudbuildProjectsWorkerPoolsGetQuery,
    response: { 200: 'WorkerPool' },
    detail: {
      tags: ['projects'],
      description: 'Returns details of a `WorkerPool`.',
      operationId: 'cloudbuild.projects.workerPools.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.cloudbuildProjectsWorkerPoolsDeleteParams,
    query: V1alpha2Model.cloudbuildProjectsWorkerPoolsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a `WorkerPool`.',
      operationId: 'cloudbuild.projects.workerPools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.cloudbuildProjectsWorkerPoolsPatchParams,
    query: V1alpha2Model.cloudbuildProjectsWorkerPoolsPatchQuery,
    body: 'WorkerPool',
    response: { 200: 'WorkerPool' },
    detail: {
      tags: ['projects'],
      description: 'Updates a `WorkerPool`.',
      operationId: 'cloudbuild.projects.workerPools.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha2/:parent/workerPools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.cloudbuildProjectsWorkerPoolsListParams,
    query: V1alpha2Model.cloudbuildProjectsWorkerPoolsListQuery,
    response: { 200: 'ListWorkerPoolsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists `WorkerPool`s by project.',
      operationId: 'cloudbuild.projects.workerPools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha2/:parent/workerPools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.cloudbuildProjectsWorkerPoolsCreateParams,
    query: V1alpha2Model.cloudbuildProjectsWorkerPoolsCreateQuery,
    body: 'WorkerPool',
    response: { 200: 'WorkerPool' },
    detail: {
      tags: ['projects'],
      description: 'Creates a `WorkerPool` to run the builds, and returns the new worker pool.',
      operationId: 'cloudbuild.projects.workerPools.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
