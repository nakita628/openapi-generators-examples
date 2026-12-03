import { Elysia, t } from 'elysia'
import { ActionListallowednodetypemodificationsModel } from './model'

export const actionListallowednodetypemodifications = new Elysia()
  .get('/#Action=ListAllowedNodeTypeModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListallowednodetypemodificationsModel.GET_ListAllowedNodeTypeModificationsQuery,
    headers:
      ActionListallowednodetypemodificationsModel.GET_ListAllowedNodeTypeModificationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
      operationId: 'GET_ListAllowedNodeTypeModifications',
    },
  })
  .post('/#Action=ListAllowedNodeTypeModifications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListallowednodetypemodificationsModel.POST_ListAllowedNodeTypeModificationsQuery,
    headers:
      ActionListallowednodetypemodificationsModel.POST_ListAllowedNodeTypeModificationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
      operationId: 'POST_ListAllowedNodeTypeModifications',
    },
  })
