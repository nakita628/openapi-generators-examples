import { Elysia, t } from 'elysia'
import {
  MetadataSchema,
  PortoutCommentSchema,
  PortoutDetailsSchema,
} from '../../components/schemas'
import { PortoutsModel } from './model'

export const portouts = new Elysia()
  .model({
    Metadata: MetadataSchema,
    PortoutComment: PortoutCommentSchema,
    PortoutDetails: PortoutDetailsSchema,
  })
  .get('/portouts', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortoutsModel.listPortoutRequestQuery,
    response: {
      200: PortoutsModel.listPortoutRequestResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Number Portout'],
      summary: 'Retrieve a list of portout requests',
      description: 'Returns the portout requests according to filters',
      operationId: 'listPortoutRequest',
    },
  })
  .get('/portouts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortoutsModel.findPortoutRequestParams,
    response: {
      200: PortoutsModel.findPortoutRequestResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Number Portout'],
      summary: 'Retrieve a portout request',
      description: 'Returns the portout request based on the ID provided',
      operationId: 'findPortoutRequest',
    },
  })
  .get('/portouts/:id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortoutsModel.findPortoutCommentsParams,
    response: {
      200: PortoutsModel.findPortoutCommentsResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Number Portout'],
      summary: 'List all comments for a portout request',
      description: 'Returns a list of comments for a portout request.',
      operationId: 'findPortoutComments',
    },
  })
  .post('/portouts/:id/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PortoutsModel.postPortRequestCommentParams,
    body: PortoutsModel.postPortRequestCommentBody,
    response: {
      201: PortoutsModel.postPortRequestCommentResponse201,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Number Portout'],
      summary: 'Create a comment on a portout request',
      description: 'Creates a comment on a portout request.',
      operationId: 'postPortRequestComment',
    },
  })
  .patch('/portouts/:id/:status', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortoutsModel.updatePortoutRequestParams,
    response: {
      200: PortoutsModel.updatePortoutRequestResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Number Portout'],
      summary: 'Update Status',
      description: 'Authorize or reject portout request',
      operationId: 'updatePortoutRequest',
    },
  })
