import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CollectionsRemoveGroupModel } from './model'

export const collectionsRemoveGroup = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/collections.remove_group', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsRemoveGroupModel.collectionsRemoveGroupBody,
    response: {
      200: CollectionsRemoveGroupModel.collectionsRemoveGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsRemoveGroupModel.collectionsRemoveGroupResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Remove a collection group',
      description:
        'This method allows you to revoke all members in a group access to a collection. Note that members of the group may still retain access through other groups or individual memberships.',
      operationId: 'collectionsRemoveGroup',
    },
  })
