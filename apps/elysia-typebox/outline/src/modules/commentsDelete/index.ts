import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CommentsDeleteModel } from './model'

export const commentsDelete = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/comments.delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: CommentsDeleteModel.commentsDeleteBody,
    response: {
      200: CommentsDeleteModel.commentsDeleteResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: CommentsDeleteModel.commentsDeleteResponse429,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Delete a comment',
      description:
        'Deletes a comment. If the comment is a top-level comment, all its children will be deleted as well.',
      operationId: 'commentsDelete',
    },
  })
