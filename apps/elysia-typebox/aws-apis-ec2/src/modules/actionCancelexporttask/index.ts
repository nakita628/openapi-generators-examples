import { Elysia, t } from 'elysia'
import { ActionCancelexporttaskModel } from './model'

export const actionCancelexporttask = new Elysia()
  .get('/#Action=CancelExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelexporttaskModel.GET_CancelExportTaskQuery,
    headers: ActionCancelexporttaskModel.GET_CancelExportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error.',
      operationId: 'GET_CancelExportTask',
    },
  })
  .post('/#Action=CancelExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelexporttaskModel.POST_CancelExportTaskQuery,
    headers: ActionCancelexporttaskModel.POST_CancelExportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Cancels an active export task. The request removes all artifacts of the export, including any partially-created Amazon S3 objects. If the export task is complete or is in the process of transferring the final disk image, the command fails and returns an error.',
      operationId: 'POST_CancelExportTask',
    },
  })
