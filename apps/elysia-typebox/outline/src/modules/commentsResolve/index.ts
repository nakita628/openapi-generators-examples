import { Elysia } from 'elysia'
import {
  AbilitySchema,
  CommentSchema,
  ErrorSchema,
  PolicySchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { CommentsResolveModel } from './model'

export const commentsResolve = new Elysia()
  .model({
    Ability: AbilitySchema,
    Comment: CommentSchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/comments.resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsResolveModel.commentsResolveBody,
    response: {
      200: CommentsResolveModel.commentsResolveResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsResolveModel.commentsResolveResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Resolve a comment',
      description:
        'Mark a comment thread as resolved. Resolved comments are hidden from the document by default and indicate that the discussion has been dealt with.',
      operationId: 'commentsResolve',
    },
  })
