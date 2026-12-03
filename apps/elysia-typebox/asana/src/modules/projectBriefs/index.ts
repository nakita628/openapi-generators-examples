import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectBriefBaseSchema,
  ProjectBriefCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
} from '../../components/schemas'
import { ProjectBriefsModel } from './model'

export const projectBriefs = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectBriefBase: ProjectBriefBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectBriefRequest: ProjectBriefRequestSchema,
    ProjectBriefResponse: ProjectBriefResponseSchema,
    ProjectCompact: ProjectCompactSchema,
  })
  .get('/project_briefs/:project_brief_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectBriefsModel.getProjectBriefParams,
    query: ProjectBriefsModel.getProjectBriefQuery,
    response: {
      200: ProjectBriefsModel.getProjectBriefResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      424: 'ErrorResponse',
      500: 'ErrorResponse',
      501: 'ErrorResponse',
      503: 'ErrorResponse',
      504: 'ErrorResponse',
    },
    detail: {
      tags: ['Project briefs'],
      summary: 'Get a project brief',
      description: 'Get the full record for a project brief.',
      operationId: 'getProjectBrief',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .put('/project_briefs/:project_brief_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectBriefsModel.updateProjectBriefParams,
    query: ProjectBriefsModel.updateProjectBriefQuery,
    body: ProjectBriefsModel.updateProjectBriefBody,
    response: {
      200: ProjectBriefsModel.updateProjectBriefResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project briefs'],
      summary: 'Update a project brief',
      description:
        'An existing project brief can be updated by making a PUT request on the URL for\nthat project brief. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated project brief record.',
      operationId: 'updateProjectBrief',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/project_briefs/:project_brief_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectBriefsModel.deleteProjectBriefParams,
    query: ProjectBriefsModel.deleteProjectBriefQuery,
    response: {
      200: ProjectBriefsModel.deleteProjectBriefResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project briefs'],
      summary: 'Delete a project brief',
      description: 'Deletes a specific, existing project brief.\n\nReturns an empty data record.',
      operationId: 'deleteProjectBrief',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
