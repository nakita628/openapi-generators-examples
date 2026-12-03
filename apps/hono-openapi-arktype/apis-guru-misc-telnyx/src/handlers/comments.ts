import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CommentSchema,
  CommentResponseResponse,
  GenericErrorResponseResponse,
  ReadCommentResponseResponse,
  ListCommentsResponseResponse,
} from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    describeRoute({
      operationId: 'listComments',
      responses: { '200': ListCommentsResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve all comments',
      tags: ['Number Orders'],
    }),
    validator(
      'query',
      type({ 'filter[comment_record_type]': 'string', 'filter[comment_record_id]': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments',
    describeRoute({
      operationId: 'createComment',
      responses: { '200': CommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a comment',
      tags: ['Number Orders'],
    }),
    validator('json', CommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    describeRoute({
      operationId: 'retrieveComment',
      responses: { '200': CommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a comment',
      tags: ['Number Orders'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments/:id/read',
    describeRoute({
      operationId: 'markCommentRead',
      responses: { '200': ReadCommentResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Mark a comment as read',
      tags: ['Number Orders'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
