import { Elysia } from 'elysia'
import {
  DateVariableCompactSchema,
  DateVariableRequestSchema,
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  ProjectCompactSchema,
  ProjectTemplateBaseSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
  RequestedRoleRequestSchema,
  ResourceExportCompactSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  TemplateRoleSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { ProjectTemplatesModel } from './model'

export const projectTemplates = new Elysia()
  .model({
    DateVariableCompact: DateVariableCompactSchema,
    DateVariableRequest: DateVariableRequestSchema,
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateBase: ProjectTemplateBaseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ProjectTemplateInstantiateProjectRequest: ProjectTemplateInstantiateProjectRequestSchema,
    ProjectTemplateResponse: ProjectTemplateResponseSchema,
    RequestedRoleRequest: RequestedRoleRequestSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
    TaskCompact: TaskCompactSchema,
    TeamCompact: TeamCompactSchema,
    TemplateRole: TemplateRoleSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/project_templates/:project_template_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectTemplatesModel.getProjectTemplateParams,
    query: ProjectTemplatesModel.getProjectTemplateQuery,
    response: {
      200: ProjectTemplatesModel.getProjectTemplateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project templates'],
      summary: 'Get a project template',
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the complete project template record for a single project template.',
      operationId: 'getProjectTemplate',
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    },
  })
  .delete('/project_templates/:project_template_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectTemplatesModel.deleteProjectTemplateParams,
    query: ProjectTemplatesModel.deleteProjectTemplateQuery,
    response: {
      200: ProjectTemplatesModel.deleteProjectTemplateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project templates'],
      summary: 'Delete a project template',
      description:
        'A specific, existing project template can be deleted by making a DELETE request on the URL for that project template.\n\nReturns an empty data record.',
      operationId: 'deleteProjectTemplate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/project_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectTemplatesModel.getProjectTemplatesQuery,
    response: {
      200: ProjectTemplatesModel.getProjectTemplatesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project templates'],
      summary: 'Get multiple project templates',
      description:
        '<b>Required scope: </b><code>project_templates:read</code>\n\nReturns the compact project template records for all project templates in the given team or workspace.',
      operationId: 'getProjectTemplates',
      security: [{ personalAccessToken: [] }, { oauth2: ['project_templates:read'] }],
    },
  })
  .post(
    '/project_templates/:project_template_gid/instantiateProject',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectTemplatesModel.instantiateProjectParams,
      query: ProjectTemplatesModel.instantiateProjectQuery,
      body: ProjectTemplatesModel.instantiateProjectBody,
      response: {
        201: ProjectTemplatesModel.instantiateProjectResponse201,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Project templates'],
        summary: 'Instantiate a project from a project template',
        description:
          '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/reference/getprojecttemplate). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/reference/workspaces) parameter._',
        operationId: 'instantiateProject',
        security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
      },
    },
  )
