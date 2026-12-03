import { Elysia, t } from 'elysia'
import { ActionDeleteuserModel } from './model'

export const actionDeleteuser = new Elysia()
  .get('/#Action=DeleteUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserModel.GET_DeleteUserQuery,
    headers: ActionDeleteuserModel.GET_DeleteUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      operationId: 'GET_DeleteUser',
    },
  })
  .post('/#Action=DeleteUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteuserModel.POST_DeleteUserQuery,
    headers: ActionDeleteuserModel.POST_DeleteUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      operationId: 'POST_DeleteUser',
    },
  })
