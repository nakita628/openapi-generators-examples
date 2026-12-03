import { Elysia } from 'elysia'
import {
  ActiveWidgetSchema,
  ErrorSchema,
  HrefSchema,
  LinksMetaSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  UserGroupSchema,
  UserGroupListSchema,
} from '../../components/schemas'
import { UserGroupsModel } from './model'

export const userGroups = new Elysia()
  .model({
    ActiveWidget: ActiveWidgetSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    UserGroup: UserGroupSchema,
    UserGroupList: UserGroupListSchema,
  })
  .get('/user-groups', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserGroupList' },
    detail: {
      tags: ['User'],
      summary: 'View your user groups',
      description:
        "View the user groups that your user account belongs to. This is typically configured by your account administator's dashboard.",
      operationId: 'getUserGroups',
    },
  })
  .get('/:userId/user-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.getThisUserGroupsParams,
    response: { 200: 'UserGroupList' },
    detail: {
      tags: ['User'],
      summary: 'Returns a list of user groups that this user belongs to.',
      operationId: 'getThisUserGroups',
    },
  })
  .post('/:userId/user-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.updateUserGroupParams,
    body: 'ActiveWidget',
    response: { 200: 'UserGroupList', 400: 'Error' },
    detail: {
      tags: ['User'],
      operationId: 'updateUserGroup',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
