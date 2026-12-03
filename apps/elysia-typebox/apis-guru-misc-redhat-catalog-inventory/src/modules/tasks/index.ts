import { Elysia, t } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  TaskSchema,
  TasksCollectionSchema,
  UUIDSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    Task: TaskSchema,
    TasksCollection: TasksCollectionSchema,
    UUID: UUIDSchema,
  })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.listTasksQuery,
    response: { 200: 'TasksCollection' },
    detail: {
      tags: ['Task'],
      summary: 'List Tasks',
      description: 'Returns an array of Task objects',
      operationId: 'listTasks',
    },
  })
  .get('/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.showTaskParams,
    response: { 200: 'Task', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Task'],
      summary: 'Show an existing Task',
      description: 'Returns a Task object',
      operationId: 'showTask',
    },
  })
  .patch('/tasks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateTaskParams,
    body: 'Task',
    response: { 204: t.Void(), 400: t.Void(), 404: 'ErrorNotFound' },
    detail: {
      tags: ['Task'],
      summary: 'Update an existing Task',
      description: 'Updates a Task object',
      operationId: 'updateTask',
    },
  })
