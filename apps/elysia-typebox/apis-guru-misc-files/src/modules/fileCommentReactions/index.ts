import { Elysia, t } from 'elysia'
import { FileCommentReactionEntitySchema } from '../../components/schemas'
import { FileCommentReactionsModel } from './model'

export const fileCommentReactions = new Elysia()
  .model({ FileCommentReactionEntity: FileCommentReactionEntitySchema })
  .post('/file_comment_reactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: FileCommentReactionsModel.PostFileCommentReactionsBody,
    response: {
      201: 'FileCommentReactionEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['file_comment_reactions'],
      summary: 'Create File Comment Reaction',
      description: 'Create File Comment Reaction',
      operationId: 'PostFileCommentReactions',
    },
  })
  .delete('/file_comment_reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileCommentReactionsModel.DeleteFileCommentReactionsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['file_comment_reactions'],
      summary: 'Delete File Comment Reaction',
      description: 'Delete File Comment Reaction',
      operationId: 'DeleteFileCommentReactionsId',
    },
  })
