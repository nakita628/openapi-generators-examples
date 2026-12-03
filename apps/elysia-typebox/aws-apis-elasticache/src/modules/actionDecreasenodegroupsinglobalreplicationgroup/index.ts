import { Elysia, t } from 'elysia'
import { ActionDecreasenodegroupsinglobalreplicationgroupModel } from './model'

export const actionDecreasenodegroupsinglobalreplicationgroup = new Elysia()
  .get('/#Action=DecreaseNodeGroupsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDecreasenodegroupsinglobalreplicationgroupModel.GET_DecreaseNodeGroupsInGlobalReplicationGroupQuery,
    headers:
      ActionDecreasenodegroupsinglobalreplicationgroupModel.GET_DecreaseNodeGroupsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Decreases the number of node groups in a Global datastore',
      operationId: 'GET_DecreaseNodeGroupsInGlobalReplicationGroup',
    },
  })
  .post('/#Action=DecreaseNodeGroupsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDecreasenodegroupsinglobalreplicationgroupModel.POST_DecreaseNodeGroupsInGlobalReplicationGroupQuery,
    headers:
      ActionDecreasenodegroupsinglobalreplicationgroupModel.POST_DecreaseNodeGroupsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Decreases the number of node groups in a Global datastore',
      operationId: 'POST_DecreaseNodeGroupsInGlobalReplicationGroup',
    },
  })
