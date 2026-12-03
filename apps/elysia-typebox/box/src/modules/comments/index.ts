import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CommentSchema,
  CommentBaseSchema,
  CommentFullSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Comment: CommentSchema,
    CommentBase: CommentBaseSchema,
    CommentFull: CommentFullSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/comments/:comment_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.get_comments_idParams,
    query: CommentsModel.get_comments_idQuery,
    response: { 200: 'CommentFull', default: 'ClientError' },
    detail: {
      tags: ['Comments'],
      summary: 'Get comment',
      description:
        'Retrieves the message and metadata for a specific comment, as well\nas information on the user who created the comment.',
      operationId: 'get_comments_id',
    },
  })
  .put('/comments/:comment_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.put_comments_idParams,
    query: CommentsModel.put_comments_idQuery,
    body: CommentsModel.put_comments_idBody,
    response: { 200: 'CommentFull', default: 'ClientError' },
    detail: {
      tags: ['Comments'],
      summary: 'Update comment',
      description: 'Update the message of a comment.',
      operationId: 'put_comments_id',
    },
  })
  .delete('/comments/:comment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.delete_comments_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Comments'],
      summary: 'Remove comment',
      description: 'Permanently deletes a comment.',
      operationId: 'delete_comments_id',
    },
  })
  .post('/comments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.post_commentsQuery,
    body: CommentsModel.post_commentsBody,
    response: { 201: 'CommentFull', default: 'ClientError' },
    detail: {
      tags: ['Comments'],
      summary: 'Create comment',
      description:
        'Adds a comment by the user to a specific file, or\nas a reply to an other comment.',
      operationId: 'post_comments',
    },
  })
