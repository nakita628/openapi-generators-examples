import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CommentSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CommentsUpdateModel } from './model'

export const commentsUpdate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Comment: CommentSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/comments.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsUpdateModel.commentsUpdateBody,
    response: {
      200: CommentsUpdateModel.commentsUpdateResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsUpdateModel.commentsUpdateResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Update a comment',
      description: 'Update a comment, either `data` or `text` is required.',
      operationId: 'commentsUpdate',
    },
  })
