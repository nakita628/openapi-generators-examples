import { Elysia } from 'elysia'
import {
  AttachmentCompactSchema,
  CustomFieldCompactSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  ProjectCompactSchema,
  ProjectTemplateCompactSchema,
  ResourceExportCompactSchema,
  TaskCompactSchema,
  TaskTemplateBaseSchema,
  TaskTemplateCompactSchema,
  TaskTemplateInstantiateTaskRequestSchema,
  TaskTemplateRecipeSchema,
  TaskTemplateRecipeCompactSchema,
  TaskTemplateResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { TaskTemplatesModel } from './model'

export const taskTemplates = new Elysia()
  .model({
    AttachmentCompact: AttachmentCompactSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
    TaskCompact: TaskCompactSchema,
    TaskTemplateBase: TaskTemplateBaseSchema,
    TaskTemplateCompact: TaskTemplateCompactSchema,
    TaskTemplateInstantiateTaskRequest: TaskTemplateInstantiateTaskRequestSchema,
    TaskTemplateRecipe: TaskTemplateRecipeSchema,
    TaskTemplateRecipeCompact: TaskTemplateRecipeCompactSchema,
    TaskTemplateResponse: TaskTemplateResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/task_templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskTemplatesModel.getTaskTemplatesQuery,
    response: {
      200: TaskTemplatesModel.getTaskTemplatesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Task templates'],
      summary: 'Get multiple task templates',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the compact task template records for some filtered set of task templates. You must specify a `project`',
      operationId: 'getTaskTemplates',
      security: [{ personalAccessToken: [] }, { oauth2: ['task_templates:read'] }],
    },
  })
  .get('/task_templates/:task_template_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskTemplatesModel.getTaskTemplateParams,
    query: TaskTemplatesModel.getTaskTemplateQuery,
    response: {
      200: TaskTemplatesModel.getTaskTemplateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Task templates'],
      summary: 'Get a task template',
      description:
        '<b>Required scope: </b><code>task_templates:read</code>\n\nReturns the complete task template record for a single task template.',
      operationId: 'getTaskTemplate',
      security: [{ personalAccessToken: [] }, { oauth2: ['task_templates:read'] }],
    },
  })
  .delete('/task_templates/:task_template_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskTemplatesModel.deleteTaskTemplateParams,
    query: TaskTemplatesModel.deleteTaskTemplateQuery,
    response: {
      200: TaskTemplatesModel.deleteTaskTemplateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Task templates'],
      summary: 'Delete a task template',
      description:
        'A specific, existing task template can be deleted by making a DELETE request on the URL for that task template. Returns an empty data record.',
      operationId: 'deleteTaskTemplate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/task_templates/:task_template_gid/instantiateTask', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TaskTemplatesModel.instantiateTaskParams,
    query: TaskTemplatesModel.instantiateTaskQuery,
    body: TaskTemplatesModel.instantiateTaskBody,
    response: {
      201: TaskTemplatesModel.instantiateTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Task templates'],
      summary: 'Instantiate a task from a task template',
      description:
        'Creates and returns a job that will asynchronously handle the task instantiation.',
      operationId: 'instantiateTask',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
