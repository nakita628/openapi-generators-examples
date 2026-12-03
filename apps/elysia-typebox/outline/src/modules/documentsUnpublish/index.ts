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
import { DocumentsUnpublishModel } from './model'

export const documentsUnpublish = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.unpublish', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsUnpublishModel.documentsUnpublishBody,
    response: {
      200: DocumentsUnpublishModel.documentsUnpublishResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsUnpublishModel.documentsUnpublishResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Unpublish a document',
      description:
        'Unpublishing a document moves it back to a draft status and out of the collection.',
      operationId: 'documentsUnpublish',
    },
  })
