import { Elysia, t } from 'elysia'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'
import { ActionCreateuserModel } from './model'

export const actionCreateuser = new Elysia()
  .model({
    InputAuthenticationType: InputAuthenticationTypeSchema,
    PasswordListInput: PasswordListInputSchema,
    String: StringSchema,
    Tag: TagSchema,
  })
  .get('/#Action=CreateUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateuserModel.GET_CreateUserQuery,
    headers: ActionCreateuserModel.GET_CreateUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      operationId: 'GET_CreateUser',
    },
  })
  .post('/#Action=CreateUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateuserModel.POST_CreateUserQuery,
    headers: ActionCreateuserModel.POST_CreateUserHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      operationId: 'POST_CreateUser',
    },
  })
