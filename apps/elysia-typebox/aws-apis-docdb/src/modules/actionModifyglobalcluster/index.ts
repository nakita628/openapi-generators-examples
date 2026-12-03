import { Elysia, t } from 'elysia'
import { ActionModifyglobalclusterModel } from './model'

export const actionModifyglobalcluster = new Elysia()
  .get('/#Action=ModifyGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalclusterModel.GET_ModifyGlobalClusterQuery,
    headers: ActionModifyglobalclusterModel.GET_ModifyGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      operationId: 'GET_ModifyGlobalCluster',
    },
  })
  .post('/#Action=ModifyGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalclusterModel.POST_ModifyGlobalClusterQuery,
    headers: ActionModifyglobalclusterModel.POST_ModifyGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      operationId: 'POST_ModifyGlobalCluster',
    },
  })
