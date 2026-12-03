import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesDuplicateModel } from './model'

export const templatesDuplicate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.duplicate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesDuplicateModel.templatesDuplicateBody,
    response: {
      200: TemplatesDuplicateModel.templatesDuplicateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: TemplatesDuplicateModel.templatesDuplicateResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Duplicate a template',
      description:
        'Create a copy of an existing template. Optionally override the title and target collection.',
      operationId: 'templatesDuplicate',
    },
  })
