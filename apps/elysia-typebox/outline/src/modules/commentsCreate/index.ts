import { Elysia } from 'elysia'
import { CommentSchema, ErrorSchema, UserSchema, UserRoleSchema } from '../../components/schemas'
import { CommentsCreateModel } from './model'

export const commentsCreate = new Elysia()
  .model({ Comment: CommentSchema, Error: ErrorSchema, User: UserSchema, UserRole: UserRoleSchema })
  .post('/comments.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsCreateModel.commentsCreateBody,
    response: {
      200: CommentsCreateModel.commentsCreateResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsCreateModel.commentsCreateResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Create a comment',
      description:
        'Add a comment or reply to a document, either `data` or `text` is required. Provide `anchorText` to create an inline comment attached to a specific text range in the document.',
      operationId: 'commentsCreate',
    },
  })
