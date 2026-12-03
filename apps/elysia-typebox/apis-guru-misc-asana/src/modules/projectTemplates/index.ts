import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  DateVariableCompactSchema,
  DateVariableRequestSchema,
  ErrorSchema,
  ErrorResponseSchema,
  JobCompactSchema,
  ProjectCompactSchema,
  ProjectTemplateBaseSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { ProjectTemplatesModel } from './model'

export const projectTemplates = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    DateVariableCompact: DateVariableCompactSchema,
    DateVariableRequest: DateVariableRequestSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    JobCompact: JobCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateBase: ProjectTemplateBaseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ProjectTemplateInstantiateProjectRequest: ProjectTemplateInstantiateProjectRequestSchema,
    ProjectTemplateResponse: ProjectTemplateResponseSchema,
    TaskCompact: TaskCompactSchema,
    TeamCompact: TeamCompactSchema,
    UserCompact: UserCompactSchema,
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
        'Returns the compact project template records for all project templates in the given team or workspace.',
      operationId: 'getProjectTemplates',
    },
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
      description: 'Returns the complete project template record for a single project template.',
      operationId: 'getProjectTemplate',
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
          'Creates and returns a job that will asynchronously handle the project instantiation.\n\nTo form this request, it is recommended to first make a request to [get a project template](/docs/get-a-project-template). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.\n\n_Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/docs/workspace) parameter._',
        operationId: 'instantiateProject',
      },
    },
  )
