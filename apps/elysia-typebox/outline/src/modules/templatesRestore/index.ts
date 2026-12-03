import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesRestoreModel } from './model'

export const templatesRestore = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.restore', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesRestoreModel.templatesRestoreBody,
    response: {
      200: TemplatesRestoreModel.templatesRestoreResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: TemplatesRestoreModel.templatesRestoreResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Restore a template',
      description: 'Restore a previously deleted template by its unique identifier.',
      operationId: 'templatesRestore',
    },
  })
