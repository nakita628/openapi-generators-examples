import { Elysia, t } from 'elysia'
import { ActionCancelexporttaskModel } from './model'

export const actionCancelexporttask = new Elysia()
  .get('/#Action=CancelExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelexporttaskModel.GET_CancelExportTaskQuery,
    headers: ActionCancelexporttaskModel.GET_CancelExportTaskHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      operationId: 'GET_CancelExportTask',
    },
  })
  .post('/#Action=CancelExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelexporttaskModel.POST_CancelExportTaskQuery,
    headers: ActionCancelexporttaskModel.POST_CancelExportTaskHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      operationId: 'POST_CancelExportTask',
    },
  })
