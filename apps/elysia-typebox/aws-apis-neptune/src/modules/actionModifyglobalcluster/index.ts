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
        'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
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
        'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
      operationId: 'POST_ModifyGlobalCluster',
    },
  })
