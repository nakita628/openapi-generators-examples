import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { ProjectStatusesModel } from './model'

export const projectStatuses = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/project_statuses/:project_status_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectStatusesModel.getProjectStatusParams,
    query: ProjectStatusesModel.getProjectStatusQuery,
    response: {
      200: ProjectStatusesModel.getProjectStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project statuses'],
      summary: 'Get a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nReturns the complete record for a single status update.',
      operationId: 'getProjectStatus',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/project_statuses/:project_status_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectStatusesModel.deleteProjectStatusParams,
    query: ProjectStatusesModel.deleteProjectStatusQuery,
    response: {
      200: ProjectStatusesModel.deleteProjectStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project statuses'],
      summary: 'Delete a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*\n\nDeletes a specific, existing project status update.\n\nReturns an empty data record.',
      operationId: 'deleteProjectStatus',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
