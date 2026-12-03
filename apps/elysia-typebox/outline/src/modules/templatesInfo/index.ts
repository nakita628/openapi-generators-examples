import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesInfoModel } from './model'

export const templatesInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesInfoModel.templatesInfoBody,
    response: {
      200: TemplatesInfoModel.templatesInfoResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: TemplatesInfoModel.templatesInfoResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'Retrieve a template',
      description: 'Retrieve a template by its unique identifier.',
      operationId: 'templatesInfo',
    },
  })
