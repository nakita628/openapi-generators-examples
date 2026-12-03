import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationSchema,
  UserSchema,
  UserRoleSchema,
  ViewSchema,
} from '../../components/schemas'
import { ViewsListModel } from './model'

export const viewsList = new Elysia()
  .model({
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
    View: ViewSchema,
  })
  .post('/views.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: ViewsListModel.viewsListBody,
    response: {
      200: ViewsListModel.viewsListResponse200,
      401: 'Error',
      403: 'Error',
      429: ViewsListModel.viewsListResponse429,
    },
    detail: {
      tags: ['Views'],
      summary: 'List all views',
      description: 'List all users that have viewed a document and the overall view count.',
      operationId: 'viewsList',
    },
  })
