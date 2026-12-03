import { Elysia, t } from 'elysia'
import { ActionDeleteglobalclusterModel } from './model'

export const actionDeleteglobalcluster = new Elysia()
  .get('/#Action=DeleteGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteglobalclusterModel.GET_DeleteGlobalClusterQuery,
    headers: ActionDeleteglobalclusterModel.GET_DeleteGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      operationId: 'GET_DeleteGlobalCluster',
    },
  })
  .post('/#Action=DeleteGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteglobalclusterModel.POST_DeleteGlobalClusterQuery,
    headers: ActionDeleteglobalclusterModel.POST_DeleteGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      operationId: 'POST_DeleteGlobalCluster',
    },
  })
