import { Elysia, t } from 'elysia'
import { WorkerFeaturesModel } from './model'

export const workerFeatures = new Elysia()
  .get('/worker_features', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkerFeaturesModel.worker_features_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['worker_features'],
      operationId: 'worker_features_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/worker_features/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkerFeaturesModel.worker_features_retrieveParams,
    query: WorkerFeaturesModel.worker_features_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['worker_features'],
      operationId: 'worker_features_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
