import { Elysia, t } from 'elysia'
import { ActionAddroletodbclusterModel } from './model'

export const actionAddroletodbcluster = new Elysia()
  .get('/#Action=AddRoleToDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddroletodbclusterModel.GET_AddRoleToDBClusterQuery,
    headers: ActionAddroletodbclusterModel.GET_AddRoleToDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      operationId: 'GET_AddRoleToDBCluster',
    },
  })
  .post('/#Action=AddRoleToDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAddroletodbclusterModel.POST_AddRoleToDBClusterQuery,
    headers: ActionAddroletodbclusterModel.POST_AddRoleToDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      operationId: 'POST_AddRoleToDBCluster',
    },
  })
