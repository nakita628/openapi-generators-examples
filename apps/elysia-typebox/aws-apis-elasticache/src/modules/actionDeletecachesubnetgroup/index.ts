import { Elysia, t } from 'elysia'
import { ActionDeletecachesubnetgroupModel } from './model'

export const actionDeletecachesubnetgroup = new Elysia()
  .get('/#Action=DeleteCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecachesubnetgroupModel.GET_DeleteCacheSubnetGroupQuery,
    headers: ActionDeletecachesubnetgroupModel.GET_DeleteCacheSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      operationId: 'GET_DeleteCacheSubnetGroup',
    },
  })
  .post('/#Action=DeleteCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecachesubnetgroupModel.POST_DeleteCacheSubnetGroupQuery,
    headers: ActionDeletecachesubnetgroupModel.POST_DeleteCacheSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      operationId: 'POST_DeleteCacheSubnetGroup',
    },
  })
