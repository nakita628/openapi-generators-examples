import { Elysia } from 'elysia'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  InvalidRequestSchema,
  SubmissionDataRequestSchema,
} from '../../components/schemas'
import { DataRequestsModel } from './model'

export const dataRequests = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    Error: ErrorSchema,
    InvalidRequest: InvalidRequestSchema,
    SubmissionDataRequest: SubmissionDataRequestSchema,
  })
  .get('/data_requests/:data_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataRequestsModel.getDataRequestParams,
    response: { 200: 'SubmissionDataRequest', 401: 'AuthenticationError', 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'Look up a submission data request',
      operationId: 'getDataRequest',
      security: [{ api_token_basic: [] }],
    },
  })
  .put('/data_requests/:data_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DataRequestsModel.updateDataRequestParams,
    body: DataRequestsModel.updateDataRequestBody,
    response: {
      200: DataRequestsModel.updateDataRequestResponse200,
      401: 'AuthenticationError',
      404: 'Error',
      422: 'InvalidRequest',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Update a submission data request',
      operationId: 'updateDataRequest',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/data_requests/:data_request_id/tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: DataRequestsModel.createDataRequestTokenParams,
    response: {
      201: DataRequestsModel.createDataRequestTokenResponse201,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Creates a new data request token for form authentication',
      operationId: 'createDataRequestToken',
      security: [{ api_token_basic: [] }],
    },
  })
