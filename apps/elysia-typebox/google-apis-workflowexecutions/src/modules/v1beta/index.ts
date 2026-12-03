import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ExecutionSchema,
  ListExecutionsResponseSchema,
  PositionSchema,
  StackTraceSchema,
  StackTraceElementSchema,
  StatusSchema,
  StepSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    Error: ErrorSchema,
    Execution: ExecutionSchema,
    ListExecutionsResponse: ListExecutionsResponseSchema,
    Position: PositionSchema,
    StackTrace: StackTraceSchema,
    StackTraceElement: StackTraceElementSchema,
    Status: StatusSchema,
    Step: StepSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsGetParams,
    query: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsGetQuery,
    response: { 200: 'Execution' },
    detail: {
      tags: ['projects'],
      description: 'Returns an execution of the given name.',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsListParams,
    query: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsListQuery,
    response: { 200: 'ListExecutionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns a list of executions which belong to the workflow with the given name. The method returns executions of all workflow revisions. Returned executions are ordered by their start time (newest first).',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/executions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsCreateParams,
    query: V1betaModel.workflowexecutionsProjectsLocationsWorkflowsExecutionsCreateQuery,
    body: 'Execution',
    response: { 200: 'Execution' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new execution using the latest revision of the given workflow.',
      operationId: 'workflowexecutions.projects.locations.workflows.executions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
