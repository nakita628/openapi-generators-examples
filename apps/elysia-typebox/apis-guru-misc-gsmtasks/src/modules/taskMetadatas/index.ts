import { Elysia, t } from 'elysia'
import { TaskMetadatasModel } from './model'

export const taskMetadatas = new Elysia()
  .get('/task_metadatas', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskMetadatasModel.task_metadatas_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_metadatas'],
      operationId: 'task_metadatas_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_metadatas/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskMetadatasModel.task_metadatas_retrieveParams,
    query: TaskMetadatasModel.task_metadatas_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_metadatas'],
      operationId: 'task_metadatas_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
