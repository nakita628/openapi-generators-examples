import { Elysia } from 'elysia'
import {
  CommentSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  ReadCommentSchema,
} from '../../components/schemas'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .model({
    Comment: CommentSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    ReadComment: ReadCommentSchema,
  })
  .get('/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.listCommentsQuery,
    response: { 200: CommentsModel.listCommentsResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve all comments',
      operationId: 'listComments',
    },
  })
  .post('/comments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Comment',
    response: { 200: CommentsModel.createCommentResponse200, default: 'Errors' },
    detail: { tags: ['Number Orders'], summary: 'Create a comment', operationId: 'createComment' },
  })
  .get('/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.retrieveCommentParams,
    response: { 200: CommentsModel.retrieveCommentResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve a comment',
      operationId: 'retrieveComment',
    },
  })
  .patch('/comments/:id/read', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.markCommentReadParams,
    response: { 200: CommentsModel.markCommentReadResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Mark a comment as read',
      operationId: 'markCommentRead',
    },
  })
