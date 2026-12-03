import { Elysia, t } from 'elysia'
import { ActionDeletecachesecuritygroupModel } from './model'

export const actionDeletecachesecuritygroup = new Elysia()
  .get('/#Action=DeleteCacheSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecachesecuritygroupModel.GET_DeleteCacheSecurityGroupQuery,
    headers: ActionDeletecachesecuritygroupModel.GET_DeleteCacheSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
      operationId: 'GET_DeleteCacheSecurityGroup',
    },
  })
  .post('/#Action=DeleteCacheSecurityGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecachesecuritygroupModel.POST_DeleteCacheSecurityGroupQuery,
    headers: ActionDeletecachesecuritygroupModel.POST_DeleteCacheSecurityGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
      operationId: 'POST_DeleteCacheSecurityGroup',
    },
  })
