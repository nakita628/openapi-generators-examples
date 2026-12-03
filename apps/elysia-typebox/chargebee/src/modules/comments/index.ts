import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  CommentSchema,
} from '../../components/schemas'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Comment: CommentSchema,
  })
  .post('/comments/:comment-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.delete_a_commentParams,
    headers: CommentsModel.delete_a_commentHeaders,
    response: {
      200: CommentsModel.delete_a_commentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['comments'],
      summary: 'Delete a comment',
      description:
        'Delete a comment for an [entity](/docs/api/v2/pcv-1/comments/create-a-comment#entity_type) identified by comment ID.\n\nOnly the comments that are added via Admin console and API can be deleted. Chargebee generated "System" comments cannot be deleted.\n',
      operationId: 'delete_a_comment',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/comments/:comment-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.retrieve_a_commentParams,
    headers: CommentsModel.retrieve_a_commentHeaders,
    response: {
      200: CommentsModel.retrieve_a_commentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['comments'],
      summary: 'Retrieve a comment',
      description: 'Retrieve a comment for an entity identified by comment ID.\n',
      operationId: 'retrieve_a_comment',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/comments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.list_commentsQuery,
    headers: CommentsModel.list_commentsHeaders,
    response: {
      200: CommentsModel.list_commentsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['comments'],
      summary: 'List comments',
      description:
        'Retrieve the list of comments sorted by the recent ones on the top.\n\nIf you want to retrieve the list of comments for an [entity](/docs/api/v2/pcv-1/comments/list-comments), for example, subscription you can filter them by passing the entity type and unique identifier for that entity, for example, subscription ID.\n',
      operationId: 'list_comments',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/comments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CommentsModel.create_a_commentHeaders,
    body: CommentsModel.create_a_commentBody,
    response: {
      200: CommentsModel.create_a_commentResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['comments'],
      summary: 'Create a comment',
      description:
        'Create a new comment for an entity. The newly added comment will be shown in the web interface as well.\n',
      operationId: 'create_a_comment',
      security: [{ BasicAuth: [] }],
    },
  })
