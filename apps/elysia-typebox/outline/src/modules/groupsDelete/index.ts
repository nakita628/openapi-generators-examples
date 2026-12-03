import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { GroupsDeleteModel } from './model'

export const groupsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/groups.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsDeleteModel.groupsDeleteBody,
    response: {
      200: GroupsDeleteModel.groupsDeleteResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: GroupsDeleteModel.groupsDeleteResponse429,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a group',
      description:
        'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
      operationId: 'groupsDelete',
    },
  })
