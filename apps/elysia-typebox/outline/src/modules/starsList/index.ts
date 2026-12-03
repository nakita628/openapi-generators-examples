import { Elysia } from 'elysia'
import {
  AbilitySchema,
  DocumentSchema,
  DocumentDataAttributeSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  StarSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { StarsListModel } from './model'

export const starsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Document: DocumentSchema,
    DocumentDataAttribute: DocumentDataAttributeSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Star: StarSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/stars.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pagination',
    response: {
      200: StarsListModel.starsListResponse200,
      401: 'Error',
      403: 'Error',
      429: StarsListModel.starsListResponse429,
    },
    detail: {
      tags: ['Stars'],
      summary: 'List all stars',
      description:
        'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
      operationId: 'starsList',
    },
  })
