import { Elysia, t } from 'elysia'
import { ActionRemovefromglobalclusterModel } from './model'

export const actionRemovefromglobalcluster = new Elysia()
  .get('/#Action=RemoveFromGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovefromglobalclusterModel.GET_RemoveFromGlobalClusterQuery,
    headers: ActionRemovefromglobalclusterModel.GET_RemoveFromGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'GET_RemoveFromGlobalCluster',
    },
  })
  .post('/#Action=RemoveFromGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovefromglobalclusterModel.POST_RemoveFromGlobalClusterQuery,
    headers: ActionRemovefromglobalclusterModel.POST_RemoveFromGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'POST_RemoveFromGlobalCluster',
    },
  })
