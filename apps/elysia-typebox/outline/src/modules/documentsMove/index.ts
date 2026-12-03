import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CollectionSchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PermissionSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsMoveModel } from './model'

export const documentsMove = new Elysia()
  .model({
    Ability: AbilitySchema,
    Collection: CollectionSchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Permission: PermissionSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.move', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsMoveModel.documentsMoveBody,
    response: {
      200: DocumentsMoveModel.documentsMoveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsMoveModel.documentsMoveResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Move a document',
      description:
        'Move a document to a new location or collection. If no parent document is provided, the document will be moved to the collection root.',
      operationId: 'documentsMove',
    },
  })
