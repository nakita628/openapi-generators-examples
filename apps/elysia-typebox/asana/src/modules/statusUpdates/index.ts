import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  LikeSchema,
  NextPageSchema,
  ProjectCompactSchema,
  ReactionSummaryItemCompactSchema,
  StatusUpdateBaseSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { StatusUpdatesModel } from './model'

export const statusUpdates = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    Like: LikeSchema,
    NextPage: NextPageSchema,
    ProjectCompact: ProjectCompactSchema,
    ReactionSummaryItemCompact: ReactionSummaryItemCompactSchema,
    StatusUpdateBase: StatusUpdateBaseSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    StatusUpdateRequest: StatusUpdateRequestSchema,
    StatusUpdateResponse: StatusUpdateResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/status_updates/:status_update_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatusUpdatesModel.getStatusParams,
    query: StatusUpdatesModel.getStatusQuery,
    response: {
      200: StatusUpdatesModel.getStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Status updates'],
      summary: 'Get a status update',
      description: 'Returns the complete record for a single status update.',
      operationId: 'getStatus',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/status_updates/:status_update_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatusUpdatesModel.deleteStatusParams,
    query: StatusUpdatesModel.deleteStatusQuery,
    response: {
      200: StatusUpdatesModel.deleteStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Status updates'],
      summary: 'Delete a status update',
      description: 'Deletes a specific, existing status update.\n\nReturns an empty data record.',
      operationId: 'deleteStatus',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/status_updates', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatusUpdatesModel.getStatusesForObjectQuery,
    response: {
      200: StatusUpdatesModel.getStatusesForObjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Status updates'],
      summary: 'Get status updates from an object',
      description: 'Returns the compact status update records for all updates on the object.',
      operationId: 'getStatusesForObject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/status_updates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: StatusUpdatesModel.createStatusForObjectQuery,
    body: StatusUpdatesModel.createStatusForObjectBody,
    response: {
      201: StatusUpdatesModel.createStatusForObjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Status updates'],
      summary: 'Create a status update',
      description:
        'Creates a new status update on an object.\nReturns the full record of the newly created status update.',
      operationId: 'createStatusForObject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
