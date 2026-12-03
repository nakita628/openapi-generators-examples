import { Elysia } from 'elysia'
import { ErrorSchema, GroupSchema } from '../../components/schemas'
import { GroupsRemoveUserModel } from './model'

export const groupsRemoveUser = new Elysia()
  .model({ Error: ErrorSchema, Group: GroupSchema })
  .post('/groups.remove_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsRemoveUserModel.groupsRemoveUserBody,
    response: {
      200: GroupsRemoveUserModel.groupsRemoveUserResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsRemoveUserModel.groupsRemoveUserResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove a group member',
      description: 'This method allows you to remove a user from the group.',
      operationId: 'groupsRemoveUser',
    },
  })
