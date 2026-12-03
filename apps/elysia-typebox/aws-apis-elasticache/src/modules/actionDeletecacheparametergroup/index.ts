import { Elysia, t } from 'elysia'
import { ActionDeletecacheparametergroupModel } from './model'

export const actionDeletecacheparametergroup = new Elysia()
  .get('/#Action=DeleteCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecacheparametergroupModel.GET_DeleteCacheParameterGroupQuery,
    headers: ActionDeletecacheparametergroupModel.GET_DeleteCacheParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      operationId: 'GET_DeleteCacheParameterGroup',
    },
  })
  .post('/#Action=DeleteCacheParameterGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletecacheparametergroupModel.POST_DeleteCacheParameterGroupQuery,
    headers: ActionDeletecacheparametergroupModel.POST_DeleteCacheParameterGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      operationId: 'POST_DeleteCacheParameterGroup',
    },
  })
