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
import { DocumentsArchiveModel } from './model'

export const documentsArchive = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsArchiveModel.documentsArchiveBody,
    response: {
      200: DocumentsArchiveModel.documentsArchiveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsArchiveModel.documentsArchiveResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Archive a document',
      description:
        'Archiving a document allows outdated information to be moved out of sight whilst retaining the ability to optionally search and restore it later.',
      operationId: 'documentsArchive',
    },
  })
