import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  TemplateSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { TemplatesListModel } from './model'

export const templatesList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    Template: TemplateSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/templates.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesListModel.templatesListBody,
    response: {
      200: TemplatesListModel.templatesListResponse200,
      401: 'Error',
      403: 'Error',
      429: TemplatesListModel.templatesListResponse429,
    },
    detail: {
      tags: ['Templates'],
      summary: 'List all templates',
      description:
        'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
      operationId: 'templatesList',
    },
  })
