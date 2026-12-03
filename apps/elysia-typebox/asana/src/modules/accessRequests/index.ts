import { Elysia } from 'elysia'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  AccessRequestTargetIdCompactSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { AccessRequestsModel } from './model'

export const accessRequests = new Elysia()
  .model({
    AccessRequestCreateRequest: AccessRequestCreateRequestSchema,
    AccessRequestResponse: AccessRequestResponseSchema,
    AccessRequestTargetIdCompact: AccessRequestTargetIdCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/access_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccessRequestsModel.getAccessRequestsQuery,
    response: {
      200: AccessRequestsModel.getAccessRequestsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Access requests'],
      summary: 'Get access requests',
      description:
        'Returns the pending access requests for a target object or a target object filtered by user.',
      operationId: 'getAccessRequests',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/access_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccessRequestsModel.createAccessRequestBody,
    response: {
      201: AccessRequestsModel.createAccessRequestResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Access requests'],
      summary: 'Create an access request',
      description:
        'Submits a new access request for a private object. Currently supports projects and portfolios.',
      operationId: 'createAccessRequest',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/access_requests/:access_request_gid/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccessRequestsModel.approveAccessRequestParams,
    response: {
      200: AccessRequestsModel.approveAccessRequestResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Access requests'],
      summary: 'Approve an access request',
      description: 'Approves an access request for a target object.',
      operationId: 'approveAccessRequest',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/access_requests/:access_request_gid/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccessRequestsModel.rejectAccessRequestParams,
    response: {
      200: AccessRequestsModel.rejectAccessRequestResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Access requests'],
      summary: 'Reject an access request',
      description: 'Rejects an access request for a target object.',
      operationId: 'rejectAccessRequest',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
