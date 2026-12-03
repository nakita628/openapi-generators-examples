import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CommentSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CommentsInfoModel } from './model'

export const commentsInfo = new Elysia()
  .model({
    Ability: AbilitySchema,
    Comment: CommentSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/comments.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsInfoModel.commentsInfoBody,
    response: {
      200: CommentsInfoModel.commentsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsInfoModel.commentsInfoResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Retrieve a comment',
      description: 'Retrieve a comment',
      operationId: 'commentsInfo',
    },
  })
