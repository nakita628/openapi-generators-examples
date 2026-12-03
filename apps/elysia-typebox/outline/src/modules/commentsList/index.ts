import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CommentSchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CommentsListModel } from './model'

export const commentsList = new Elysia()
  .model({
    Ability: AbilitySchema,
    Comment: CommentSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/comments.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsListModel.commentsListBody,
    response: {
      200: CommentsListModel.commentsListResponse200,
      401: 'Error',
      403: 'Error',
      429: CommentsListModel.commentsListResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'List all comments',
      description: 'This method will list all comments matching the given properties.',
      operationId: 'commentsList',
    },
  })
