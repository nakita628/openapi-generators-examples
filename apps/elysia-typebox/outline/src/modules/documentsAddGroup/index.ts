import { Elysia } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  ErrorSchema,
  PermissionSchema,
} from '../../components/schemas'
import { DocumentsAddGroupModel } from './model'

export const documentsAddGroup = new Elysia()
  .model({
    CollectionGroupMembership: CollectionGroupMembershipSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
  })
  .post('/documents.add_group', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsAddGroupModel.documentsAddGroupBody,
    response: {
      200: DocumentsAddGroupModel.documentsAddGroupResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsAddGroupModel.documentsAddGroupResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Add a group to a document',
      description: 'This method allows you to give all members in a group access to a document.',
      operationId: 'documentsAddGroup',
    },
  })
