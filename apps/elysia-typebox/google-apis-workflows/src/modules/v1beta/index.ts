import { Elysia } from 'elysia'
import {
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListWorkflowsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
  WorkflowSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListWorkflowsResponse: ListWorkflowsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    Workflow: WorkflowSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsWorkflowsGetParams,
    query: V1betaModel.workflowsProjectsLocationsWorkflowsGetQuery,
    response: { 200: 'Workflow' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single Workflow.',
      operationId: 'workflows.projects.locations.workflows.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsWorkflowsDeleteParams,
    query: V1betaModel.workflowsProjectsLocationsWorkflowsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a workflow with the specified name. This method also cancels and deletes all running executions of the workflow.',
      operationId: 'workflows.projects.locations.workflows.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsWorkflowsPatchParams,
    query: V1betaModel.workflowsProjectsLocationsWorkflowsPatchQuery,
    body: 'Workflow',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates an existing workflow. Running this method has no impact on already running executions of the workflow. A new revision of the workflow may be created as a result of a successful update operation. In that case, such revision will be used in new workflow executions.',
      operationId: 'workflows.projects.locations.workflows.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsListParams,
    query: V1betaModel.workflowsProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'workflows.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsOperationsListParams,
    query: V1betaModel.workflowsProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'workflows.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsWorkflowsListParams,
    query: V1betaModel.workflowsProjectsLocationsWorkflowsListQuery,
    response: { 200: 'ListWorkflowsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists Workflows in a given project and location. The default order is not specified.',
      operationId: 'workflows.projects.locations.workflows.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/workflows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.workflowsProjectsLocationsWorkflowsCreateParams,
    query: V1betaModel.workflowsProjectsLocationsWorkflowsCreateQuery,
    body: 'Workflow',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new workflow. If a workflow with the specified name already exists in the specified project and location, the long running operation will return ALREADY_EXISTS error.',
      operationId: 'workflows.projects.locations.workflows.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
