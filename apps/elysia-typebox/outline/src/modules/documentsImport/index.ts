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
import { DocumentsImportModel } from './model'

export const documentsImport = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.import', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsImportModel.documentsImportBody,
    response: {
      200: DocumentsImportModel.documentsImportResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsImportModel.documentsImportResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Import a file as a document',
      description:
        'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
      operationId: 'documentsImport',
    },
  })
