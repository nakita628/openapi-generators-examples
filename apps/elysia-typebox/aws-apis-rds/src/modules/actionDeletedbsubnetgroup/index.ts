import { Elysia, t } from 'elysia'
import { ActionDeletedbsubnetgroupModel } from './model'

export const actionDeletedbsubnetgroup = new Elysia()
  .get('/#Action=DeleteDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbsubnetgroupModel.GET_DeleteDBSubnetGroupQuery,
    headers: ActionDeletedbsubnetgroupModel.GET_DeleteDBSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      operationId: 'GET_DeleteDBSubnetGroup',
    },
  })
  .post('/#Action=DeleteDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbsubnetgroupModel.POST_DeleteDBSubnetGroupQuery,
    headers: ActionDeletedbsubnetgroupModel.POST_DeleteDBSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      operationId: 'POST_DeleteDBSubnetGroup',
    },
  })
