import { Elysia, t } from 'elysia'
import {
  TasksBackgroundImportSchema,
  TasksBackgroundImportStateEnumSchema,
} from '../../components/schemas'
import { TaskImportModel } from './model'

export const taskImport = new Elysia()
  .model({
    TasksBackgroundImport: TasksBackgroundImportSchema,
    TasksBackgroundImportStateEnum: TasksBackgroundImportStateEnumSchema,
  })
  .get('/task_import', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskImportModel.task_import_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_import'],
      operationId: 'task_import_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/task_import', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TaskImportModel.task_import_createQuery,
    body: 'TasksBackgroundImport',
    response: { 201: t.Void() },
    detail: {
      tags: ['task_import'],
      operationId: 'task_import_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_import/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskImportModel.task_import_retrieveParams,
    query: TaskImportModel.task_import_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_import'],
      operationId: 'task_import_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
