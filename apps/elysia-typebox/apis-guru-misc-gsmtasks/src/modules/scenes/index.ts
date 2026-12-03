import { Elysia, t } from 'elysia'
import { ScenesModel } from './model'

export const scenes = new Elysia()
  .get('/scenes/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenesModel.scenes_dashboard_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenes'],
      operationId: 'scenes_dashboard_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/scenes/order_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenesModel.scenes_order_list_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenes'],
      operationId: 'scenes_order_list_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/scenes/recurrence_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenesModel.scenes_recurrence_list_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenes'],
      operationId: 'scenes_recurrence_list_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/scenes/task_list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScenesModel.scenes_task_list_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scenes'],
      operationId: 'scenes_task_list_list',
      security: [{ tokenAuth: [] }],
    },
  })
