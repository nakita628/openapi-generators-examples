import { Elysia } from 'elysia'
import {
  CollectionGroupMembershipSchema,
  ErrorSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../../components/schemas'
import { DocumentsGroupMembershipsModel } from './model'

export const documentsGroupMemberships = new Elysia()
  .model({
    CollectionGroupMembership: CollectionGroupMembershipSchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    Pagination: PaginationSchema,
    Permission: PermissionSchema,
  })
  .post('/documents.group_memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsGroupMembershipsModel.documentsGroupMembershipsBody,
    response: {
      200: DocumentsGroupMembershipsModel.documentsGroupMembershipsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsGroupMembershipsModel.documentsGroupMembershipsResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'List document group memberships',
      description: "This method allows you to list a document's group memberships.",
      operationId: 'documentsGroupMemberships',
    },
  })
