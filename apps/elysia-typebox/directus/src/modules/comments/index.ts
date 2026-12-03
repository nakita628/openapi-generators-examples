import { Elysia, t } from 'elysia'
import {
  CollectionsSchema,
  CommentsSchema,
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { CommentsModel } from './model'

export const comments = new Elysia()
  .model({
    Collections: CollectionsSchema,
    Comments: CommentsSchema,
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.getCommentsQuery,
    response: {
      200: CommentsModel.getCommentsResponse200,
      401: CommentsModel.getCommentsResponse401,
    },
    detail: {
      tags: ['Comments'],
      summary: 'List Comments',
      description: 'List the comments.',
      operationId: 'getComments',
      security: [{ Auth: [] }],
    },
  })
  .post('/comments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.createCommentQuery,
    body: CommentsModel.createCommentBody,
    response: {
      200: CommentsModel.createCommentResponse200,
      401: CommentsModel.createCommentResponse401,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Create a Comment',
      description: 'Create a new comment.',
      operationId: 'createComment',
    },
  })
  .delete('/comments', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: CommentsModel.deleteCommentsResponse401 },
    detail: {
      tags: ['Comments'],
      summary: 'Delete Multiple Comments',
      description: 'Delete multiple existing comments.',
      operationId: 'deleteComments',
    },
  })
  .patch('/comments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommentsModel.updateCommentsQuery,
    body: CommentsModel.updateCommentsBody,
    response: {
      200: CommentsModel.updateCommentsResponse200,
      401: CommentsModel.updateCommentsResponse401,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Update Multiple Comments',
      description: 'Update multiple comments at the same time.',
      operationId: 'updateComments',
    },
  })
  .get('/comments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.getCommentParams,
    query: CommentsModel.getCommentQuery,
    response: {
      200: CommentsModel.getCommentResponse200,
      401: CommentsModel.getCommentResponse401,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Retrieve a Comment',
      description: 'Retrieve a single comment by unique identifier.',
      operationId: 'getComment',
      security: [{ Auth: [] }],
    },
  })
  .delete('/comments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.deleteCommentParams,
    response: { 200: t.Void(), 401: CommentsModel.deleteCommentResponse401 },
    detail: {
      tags: ['Comments'],
      summary: 'Delete a Comment',
      description: 'Delete an existing comment.',
      operationId: 'deleteComment',
      security: [{ Auth: [] }],
    },
  })
  .patch('/comments/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CommentsModel.updateCommentParams,
    query: CommentsModel.updateCommentQuery,
    body: CommentsModel.updateCommentBody,
    response: {
      200: CommentsModel.updateCommentResponse200,
      401: CommentsModel.updateCommentResponse401,
      404: CommentsModel.updateCommentResponse404,
    },
    detail: {
      tags: ['Comments'],
      summary: 'Update a Comment',
      description: 'Update an existing comment.',
      operationId: 'updateComment',
    },
  })
