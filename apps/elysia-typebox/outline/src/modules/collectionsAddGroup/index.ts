import { Elysia } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  ErrorSchema,
  PermissionSchema,
} from '../../components/schemas'
import { CollectionsAddGroupModel } from './model'

export const collectionsAddGroup = new Elysia()
  .model({
    CollectionGroupMembership: CollectionGroupMembershipSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
  })
  .post('/collections.add_group', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsAddGroupModel.collectionsAddGroupBody,
    response: {
      200: CollectionsAddGroupModel.collectionsAddGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CollectionsAddGroupModel.collectionsAddGroupResponse429,
    },
    detail: {
      tags: ['Collections'],
      summary: 'Add a group to a collection',
      description: 'This method allows you to give all members in a group access to a collection.',
      operationId: 'collectionsAddGroup',
    },
  })
