import { Elysia, t } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PolicySchema,
  TextEditModeSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsUpdateModel } from './model'

export const documentsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    TextEditMode: TextEditModeSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsUpdateModel.documentsUpdateBody,
    response: {
      200: DocumentsUpdateModel.documentsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: t.Void(),
      429: DocumentsUpdateModel.documentsUpdateResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Update a document',
      description: 'This method allows you to modify an already created document',
      operationId: 'documentsUpdate',
    },
  })
