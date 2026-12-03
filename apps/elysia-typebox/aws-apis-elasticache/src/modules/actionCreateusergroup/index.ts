import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateusergroupModel } from './model'

export const actionCreateusergroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateusergroupModel.GET_CreateUserGroupQuery,
    headers: ActionCreateusergroupModel.GET_CreateUserGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      operationId: 'GET_CreateUserGroup',
    },
  })
  .post('/#Action=CreateUserGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateusergroupModel.POST_CreateUserGroupQuery,
    headers: ActionCreateusergroupModel.POST_CreateUserGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      operationId: 'POST_CreateUserGroup',
    },
  })
