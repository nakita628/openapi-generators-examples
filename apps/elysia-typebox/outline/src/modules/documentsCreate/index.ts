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
import { DocumentsCreateModel } from './model'

export const documentsCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsCreateModel.documentsCreateBody,
    response: {
      200: DocumentsCreateModel.documentsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: DocumentsCreateModel.documentsCreateResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Create a document',
      description:
        'This method allows you to create or publish a new document. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
      operationId: 'documentsCreate',
    },
  })
