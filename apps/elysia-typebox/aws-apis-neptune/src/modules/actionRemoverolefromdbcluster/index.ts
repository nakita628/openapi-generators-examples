import { Elysia, t } from 'elysia'
import { ActionRemoverolefromdbclusterModel } from './model'

export const actionRemoverolefromdbcluster = new Elysia()
  .get('/#Action=RemoveRoleFromDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbclusterModel.GET_RemoveRoleFromDBClusterQuery,
    headers: ActionRemoverolefromdbclusterModel.GET_RemoveRoleFromDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      operationId: 'GET_RemoveRoleFromDBCluster',
    },
  })
  .post('/#Action=RemoveRoleFromDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemoverolefromdbclusterModel.POST_RemoveRoleFromDBClusterQuery,
    headers: ActionRemoverolefromdbclusterModel.POST_RemoveRoleFromDBClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      operationId: 'POST_RemoveRoleFromDBCluster',
    },
  })
