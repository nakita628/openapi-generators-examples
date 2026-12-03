import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsRestoreModel } from './model'

export const documentsRestore = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsRestoreModel.documentsRestoreBody,
    response: {
      200: DocumentsRestoreModel.documentsRestoreResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsRestoreModel.documentsRestoreResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Restore a document',
      description:
        'If a document has been archived or deleted, it can be restored. Optionally a revision can be passed to restore the document to a previous point in time.',
      operationId: 'documentsRestore',
    },
  })
