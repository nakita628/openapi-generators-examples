import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  OrganizationExportCompactSchema,
  OrganizationExportRequestSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { OrganizationExportsModel } from './model'

export const organizationExports = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    OrganizationExportCompact: OrganizationExportCompactSchema,
    OrganizationExportRequest: OrganizationExportRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .post('/organization_exports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OrganizationExportsModel.createOrganizationExportQuery,
    body: OrganizationExportsModel.createOrganizationExportBody,
    response: {
      201: OrganizationExportsModel.createOrganizationExportResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization exports'],
      summary: 'Create an organization export request',
      description:
        'This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.',
      operationId: 'createOrganizationExport',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/organization_exports/:organization_export_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrganizationExportsModel.getOrganizationExportParams,
    query: OrganizationExportsModel.getOrganizationExportQuery,
    response: {
      200: OrganizationExportsModel.getOrganizationExportResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization exports'],
      summary: 'Get details on an org export request',
      description: 'Returns details of a previously-requested Organization export.',
      operationId: 'getOrganizationExport',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
