import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesUpdateModel } from './model'

export const templatesUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesUpdateModel.templatesUpdateBody,
    response: {
      200: TemplatesUpdateModel.templatesUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: TemplatesUpdateModel.templatesUpdateResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Update a template',
      description: 'Update an existing template by its unique identifier.',
      operationId: 'templatesUpdate',
    },
  })
