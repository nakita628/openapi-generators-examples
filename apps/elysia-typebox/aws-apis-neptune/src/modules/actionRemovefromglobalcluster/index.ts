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
        'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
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
        'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
      operationId: 'POST_RemoveFromGlobalCluster',
    },
  })
