import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  ShareSchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { SharesListModel } from './model'

export const sharesList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Share: ShareSchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/shares.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: SharesListModel.sharesListBody,
    response: {
      200: SharesListModel.sharesListResponse200,
      401: 'Error',
      403: 'Error',
      429: SharesListModel.sharesListResponse429,
    },
    detail: {
      tags: ['Shares'],
      summary: 'List all shares',
      description: 'List all share links in the workspace.',
      operationId: 'sharesList',
    },
  })
