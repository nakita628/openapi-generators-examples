import { Elysia, t } from 'elysia'
import { ImportMappingSchema, ImportMappingLineSchema } from '../../components/schemas'
import { TaskImportMappingModel } from './model'

export const taskImportMapping = new Elysia()
  .model({ ImportMapping: ImportMappingSchema, ImportMappingLine: ImportMappingLineSchema })
  .get('/task_import_mapping', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskImportMappingModel.task_import_mapping_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_import_mapping'],
      operationId: 'task_import_mapping_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/task_import_mapping', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TaskImportMappingModel.task_import_mapping_createQuery,
    body: 'ImportMapping',
    response: { 201: t.Void() },
    detail: {
      tags: ['task_import_mapping'],
      operationId: 'task_import_mapping_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_import_mapping/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskImportMappingModel.task_import_mapping_retrieveParams,
    query: TaskImportMappingModel.task_import_mapping_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_import_mapping'],
      operationId: 'task_import_mapping_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
