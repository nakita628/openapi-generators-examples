import { Elysia, t } from 'elysia'
import { TaskAddressFeaturesModel } from './model'

export const taskAddressFeatures = new Elysia()
  .get('/task_address_features', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskAddressFeaturesModel.task_address_features_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_address_features'],
      operationId: 'task_address_features_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_address_features/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskAddressFeaturesModel.task_address_features_retrieveParams,
    query: TaskAddressFeaturesModel.task_address_features_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_address_features'],
      operationId: 'task_address_features_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
