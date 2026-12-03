import { Elysia, t } from 'elysia'
import { ActionDeleteusergroupModel } from './model'

export const actionDeleteusergroup = new Elysia()
  .get('/#Action=DeleteUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteusergroupModel.GET_DeleteUserGroupQuery,
    headers: ActionDeleteusergroupModel.GET_DeleteUserGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      operationId: 'GET_DeleteUserGroup',
    },
  })
  .post('/#Action=DeleteUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteusergroupModel.POST_DeleteUserGroupQuery,
    headers: ActionDeleteusergroupModel.POST_DeleteUserGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      operationId: 'POST_DeleteUserGroup',
    },
  })
