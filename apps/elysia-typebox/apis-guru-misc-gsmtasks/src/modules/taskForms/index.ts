import { Elysia, t } from 'elysia'
import { PatchedTaskFormSchema, TaskFormSchema } from '../../components/schemas'
import { TaskFormsModel } from './model'

export const taskForms = new Elysia()
  .model({ PatchedTaskForm: PatchedTaskFormSchema, TaskForm: TaskFormSchema })
  .get('/task_forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskFormsModel.task_forms_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['task_forms'], operationId: 'task_forms_list', security: [{ tokenAuth: [] }] },
  })
  .post('/task_forms', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TaskFormsModel.task_forms_createQuery,
    body: 'TaskForm',
    response: { 201: t.Void() },
    detail: {
      tags: ['task_forms'],
      operationId: 'task_forms_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_forms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskFormsModel.task_forms_retrieveParams,
    query: TaskFormsModel.task_forms_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_forms'],
      operationId: 'task_forms_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/task_forms/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TaskFormsModel.task_forms_updateParams,
    query: TaskFormsModel.task_forms_updateQuery,
    body: 'TaskForm',
    response: { 200: t.Void() },
    detail: {
      tags: ['task_forms'],
      operationId: 'task_forms_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/task_forms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskFormsModel.task_forms_destroyParams,
    query: TaskFormsModel.task_forms_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['task_forms'],
      operationId: 'task_forms_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/task_forms/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TaskFormsModel.task_forms_partial_updateParams,
    query: TaskFormsModel.task_forms_partial_updateQuery,
    body: 'PatchedTaskForm',
    response: { 200: t.Void() },
    detail: {
      tags: ['task_forms'],
      operationId: 'task_forms_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
