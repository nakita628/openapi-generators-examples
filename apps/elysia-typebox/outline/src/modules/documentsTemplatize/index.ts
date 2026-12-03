import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { DocumentsTemplatizeModel } from './model'

export const documentsTemplatize = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/documents.templatize', ({ body }) => { throw new Error('Not implemented') }, {
    body: DocumentsTemplatizeModel.documentsTemplatizeBody,
    response: {
      200: DocumentsTemplatizeModel.documentsTemplatizeResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: DocumentsTemplatizeModel.documentsTemplatizeResponse429,
    },
    detail: {
      tags: ['Documents'],
      summary: 'Create a template from a document',
      description:
        'This method allows you to create a new template using an existing document as the basis',
      operationId: 'documentsTemplatize',
    },
  })
