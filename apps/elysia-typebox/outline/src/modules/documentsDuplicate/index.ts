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
import { DocumentsDuplicateModel } from './model'

export const documentsDuplicate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.duplicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsDuplicateModel.documentsDuplicateBody,
    response: {
      200: DocumentsDuplicateModel.documentsDuplicateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: DocumentsDuplicateModel.documentsDuplicateResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Duplicate a document',
      description:
        'This method allows you to duplicate an existing document and optionally all of its child documents.',
      operationId: 'documentsDuplicate',
    },
  })
