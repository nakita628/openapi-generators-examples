import { Elysia } from 'elysia'
import {
  CodeCompilationConfigSchema,
  CompilationErrorSchema,
  CompilationResultSchema,
  EmptySchema,
  GitRemoteSettingsSchema,
  IntervalSchema,
  InvocationConfigSchema,
  ListCompilationResultsResponseSchema,
  ListLocationsResponseSchema,
  ListReleaseConfigsResponseSchema,
  ListRepositoriesResponseSchema,
  ListWorkflowConfigsResponseSchema,
  ListWorkflowInvocationsResponseSchema,
  ListWorkspacesResponseSchema,
  LocationSchema,
  ReleaseConfigSchema,
  RepositorySchema,
  ScheduledExecutionRecordSchema,
  ScheduledReleaseRecordSchema,
  StatusSchema,
  TargetSchema,
  WorkflowConfigSchema,
  WorkflowInvocationSchema,
  WorkspaceSchema,
  WorkspaceCompilationOverridesSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    CodeCompilationConfig: CodeCompilationConfigSchema,
    CompilationError: CompilationErrorSchema,
    CompilationResult: CompilationResultSchema,
    Empty: EmptySchema,
    GitRemoteSettings: GitRemoteSettingsSchema,
    Interval: IntervalSchema,
    InvocationConfig: InvocationConfigSchema,
    ListCompilationResultsResponse: ListCompilationResultsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListReleaseConfigsResponse: ListReleaseConfigsResponseSchema,
    ListRepositoriesResponse: ListRepositoriesResponseSchema,
    ListWorkflowConfigsResponse: ListWorkflowConfigsResponseSchema,
    ListWorkflowInvocationsResponse: ListWorkflowInvocationsResponseSchema,
    ListWorkspacesResponse: ListWorkspacesResponseSchema,
    Location: LocationSchema,
    ReleaseConfig: ReleaseConfigSchema,
    Repository: RepositorySchema,
    ScheduledExecutionRecord: ScheduledExecutionRecordSchema,
    ScheduledReleaseRecord: ScheduledReleaseRecordSchema,
    Status: StatusSchema,
    Target: TargetSchema,
    WorkflowConfig: WorkflowConfigSchema,
    WorkflowInvocation: WorkflowInvocationSchema,
    Workspace: WorkspaceSchema,
    WorkspaceCompilationOverrides: WorkspaceCompilationOverridesSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesGetParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesGetQuery,
    response: { 200: 'Workspace' },
    detail: {
      tags: ['projects'],
      description: 'Fetches a single Workspace.',
      operationId: 'dataform.projects.locations.repositories.workspaces.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesDeleteParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single Workspace.',
      operationId: 'dataform.projects.locations.repositories.workspaces.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsPatchParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsPatchQuery,
    body: 'WorkflowConfig',
    response: { 200: 'WorkflowConfig' },
    detail: {
      tags: ['projects'],
      description: 'Updates a single WorkflowConfig.',
      operationId: 'dataform.projects.locations.repositories.workflowConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsListParams,
    query: V1beta1Model.dataformProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'dataform.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/compilationResults', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesCompilationResultsListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesCompilationResultsListQuery,
    response: { 200: 'ListCompilationResultsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists CompilationResults in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.compilationResults.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/compilationResults', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesCompilationResultsCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesCompilationResultsCreateQuery,
    body: 'CompilationResult',
    response: { 200: 'CompilationResult' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new CompilationResult in a given project and location.',
      operationId: 'dataform.projects.locations.repositories.compilationResults.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/releaseConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesReleaseConfigsListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesReleaseConfigsListQuery,
    response: { 200: 'ListReleaseConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ReleaseConfigs in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.releaseConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/releaseConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesReleaseConfigsCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesReleaseConfigsCreateQuery,
    body: 'ReleaseConfig',
    response: { 200: 'ReleaseConfig' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ReleaseConfig in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.releaseConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/repositories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesListQuery,
    response: { 200: 'ListRepositoriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Repositories in a given project and location.',
      operationId: 'dataform.projects.locations.repositories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/repositories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesCreateQuery,
    body: 'Repository',
    response: { 200: 'Repository' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Repository in a given project and location.',
      operationId: 'dataform.projects.locations.repositories.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/workflowConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsListQuery,
    response: { 200: 'ListWorkflowConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists WorkflowConfigs in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workflowConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/workflowConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowConfigsCreateQuery,
    body: 'WorkflowConfig',
    response: { 200: 'WorkflowConfig' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new WorkflowConfig in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workflowConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/workflowInvocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowInvocationsListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowInvocationsListQuery,
    response: { 200: 'ListWorkflowInvocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists WorkflowInvocations in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workflowInvocations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/workflowInvocations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowInvocationsCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkflowInvocationsCreateQuery,
    body: 'WorkflowInvocation',
    response: { 200: 'WorkflowInvocation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new WorkflowInvocation in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workflowInvocations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/workspaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesListParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesListQuery,
    response: { 200: 'ListWorkspacesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Workspaces in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workspaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/workspaces', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesCreateParams,
    query: V1beta1Model.dataformProjectsLocationsRepositoriesWorkspacesCreateQuery,
    body: 'Workspace',
    response: { 200: 'Workspace' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Workspace in a given Repository.',
      operationId: 'dataform.projects.locations.repositories.workspaces.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
