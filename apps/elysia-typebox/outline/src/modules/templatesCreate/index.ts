import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesCreateModel } from './model'

export const templatesCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesCreateModel.templatesCreateBody,
    response: {
      200: TemplatesCreateModel.templatesCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: TemplatesCreateModel.templatesCreateResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Create a template',
      description:
        'Create a new template that can be used as a starting point for new documents. Templates can optionally be scoped to a specific collection.',
      operationId: 'templatesCreate',
    },
  })
