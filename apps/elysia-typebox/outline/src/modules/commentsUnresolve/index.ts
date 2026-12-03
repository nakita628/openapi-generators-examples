import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CommentSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CommentsUnresolveModel } from './model'

export const commentsUnresolve = new Elysia()
  .model({
    Ability: AbilitySchema,
    Comment: CommentSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/comments.unresolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsUnresolveModel.commentsUnresolveBody,
    response: {
      200: CommentsUnresolveModel.commentsUnresolveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsUnresolveModel.commentsUnresolveResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Unresolve a comment',
      description:
        'Mark a previously resolved comment thread as unresolved, making it visible on the document again.',
      operationId: 'commentsUnresolve',
    },
  })
