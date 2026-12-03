import { Elysia, t } from 'elysia'
import { TaskEventsModel } from './model'

export const taskEvents = new Elysia()
  .get('/task_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskEventsModel.task_events_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_events'],
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_events/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskEventsModel.task_events_retrieveParams,
    query: TaskEventsModel.task_events_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_events'],
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
      operationId: 'task_events_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
