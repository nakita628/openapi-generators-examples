import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../../components/schemas'
import { UsergroupsUsersListModel } from './model'

export const usergroupsUsersList = new Elysia()
  .model({
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsUserId: DefsUserIdSchema,
  })
  .get('/usergroups.users.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsergroupsUsersListModel.usergroups_users_listQuery,
    response: {
      200: UsergroupsUsersListModel.usergroups_users_listResponse200,
      default: UsergroupsUsersListModel.usergroups_users_listResponsedefault,
    },
    detail: {
      tags: ['usergroups.users', 'usergroups'],
      description: 'List all users in a User Group',
      operationId: 'usergroups_users_list',
      security: [{ slackAuth: ['usergroups:read'] }],
    },
  })
