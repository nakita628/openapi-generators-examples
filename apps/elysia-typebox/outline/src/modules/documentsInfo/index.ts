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
import { DocumentsInfoModel } from './model'

export const documentsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsInfoModel.documentsInfoBody,
    response: {
      200: DocumentsInfoModel.documentsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsInfoModel.documentsInfoResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Retrieve a document',
      description:
        'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
      operationId: 'documentsInfo',
    },
  })
