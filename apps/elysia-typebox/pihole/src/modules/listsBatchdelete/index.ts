import { Elysia, t } from 'elysia'
import { ListsBatchdeleteModel } from './model'

export const listsBatchdelete = new Elysia().post('/lists:batchDelete', ({ body }) => { throw new Error('Not implemented') }, {
  body: ListsBatchdeleteModel.batchDelete_listsBody,
  response: {
    204: t.Void(),
    400: ListsBatchdeleteModel.batchDelete_listsResponse400,
    401: ListsBatchdeleteModel.batchDelete_listsResponse401,
    404: ListsBatchdeleteModel.batchDelete_listsResponse404,
  },
  detail: {
    tags: ['List management'],
    summary: 'Delete lists',
    description:
      'Deletes multiple lists in the `lists` object. The `{list}`s themselves are specified in the request body (POST JSON).\n',
    operationId: 'batchDelete_lists',
  },
})
