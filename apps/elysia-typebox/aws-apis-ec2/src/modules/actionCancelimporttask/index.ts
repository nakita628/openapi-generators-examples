import { Elysia, t } from 'elysia'
import { ActionCancelimporttaskModel } from './model'

export const actionCancelimporttask = new Elysia()
  .get('/#Action=CancelImportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelimporttaskModel.GET_CancelImportTaskQuery,
    headers: ActionCancelimporttaskModel.GET_CancelImportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels an in-process import virtual machine or import snapshot task.',
      operationId: 'GET_CancelImportTask',
    },
  })
  .post('/#Action=CancelImportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelimporttaskModel.POST_CancelImportTaskQuery,
    headers: ActionCancelimporttaskModel.POST_CancelImportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels an in-process import virtual machine or import snapshot task.',
      operationId: 'POST_CancelImportTask',
    },
  })
