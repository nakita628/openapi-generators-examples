import { Elysia, t } from 'elysia'
import { GroupsBatchdeleteModel } from './model'

export const groupsBatchdelete = new Elysia().post('/groups:batchDelete', ({ body }) => { throw new Error('Not implemented') }, {
  body: GroupsBatchdeleteModel.batchDelete_groupsBody,
  response: {
    204: t.Void(),
    400: GroupsBatchdeleteModel.batchDelete_groupsResponse400,
    401: GroupsBatchdeleteModel.batchDelete_groupsResponse401,
    404: GroupsBatchdeleteModel.batchDelete_groupsResponse404,
  },
  detail: {
    tags: ['Group management'],
    summary: 'Delete multiple groups',
    description:
      'Deletes multiple groups in the `groups` object. The `{groups}` themselves are specified in the request body (POST JSON).\n',
    operationId: 'batchDelete_groups',
  },
})
