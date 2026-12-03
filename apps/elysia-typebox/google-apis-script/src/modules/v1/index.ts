import { Elysia } from 'elysia'
import {
  ContentSchema,
  CreateProjectRequestSchema,
  DeploymentSchema,
  DeploymentConfigSchema,
  EmptySchema,
  EntryPointSchema,
  FileSchema,
  GoogleAppsScriptTypeAddOnEntryPointSchema,
  GoogleAppsScriptTypeExecutionApiConfigSchema,
  GoogleAppsScriptTypeExecutionApiEntryPointSchema,
  GoogleAppsScriptTypeFunctionSchema,
  GoogleAppsScriptTypeFunctionSetSchema,
  GoogleAppsScriptTypeProcessSchema,
  GoogleAppsScriptTypeUserSchema,
  GoogleAppsScriptTypeWebAppConfigSchema,
  GoogleAppsScriptTypeWebAppEntryPointSchema,
  ListDeploymentsResponseSchema,
  ListScriptProcessesResponseSchema,
  ListUserProcessesResponseSchema,
  ListVersionsResponseSchema,
  MetricsSchema,
  MetricsValueSchema,
  ProjectSchema,
  UpdateDeploymentRequestSchema,
  VersionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Content: ContentSchema,
    CreateProjectRequest: CreateProjectRequestSchema,
    Deployment: DeploymentSchema,
    DeploymentConfig: DeploymentConfigSchema,
    Empty: EmptySchema,
    EntryPoint: EntryPointSchema,
    File: FileSchema,
    GoogleAppsScriptTypeAddOnEntryPoint: GoogleAppsScriptTypeAddOnEntryPointSchema,
    GoogleAppsScriptTypeExecutionApiConfig: GoogleAppsScriptTypeExecutionApiConfigSchema,
    GoogleAppsScriptTypeExecutionApiEntryPoint: GoogleAppsScriptTypeExecutionApiEntryPointSchema,
    GoogleAppsScriptTypeFunction: GoogleAppsScriptTypeFunctionSchema,
    GoogleAppsScriptTypeFunctionSet: GoogleAppsScriptTypeFunctionSetSchema,
    GoogleAppsScriptTypeProcess: GoogleAppsScriptTypeProcessSchema,
    GoogleAppsScriptTypeUser: GoogleAppsScriptTypeUserSchema,
    GoogleAppsScriptTypeWebAppConfig: GoogleAppsScriptTypeWebAppConfigSchema,
    GoogleAppsScriptTypeWebAppEntryPoint: GoogleAppsScriptTypeWebAppEntryPointSchema,
    ListDeploymentsResponse: ListDeploymentsResponseSchema,
    ListScriptProcessesResponse: ListScriptProcessesResponseSchema,
    ListUserProcessesResponse: ListUserProcessesResponseSchema,
    ListVersionsResponse: ListVersionsResponseSchema,
    Metrics: MetricsSchema,
    MetricsValue: MetricsValueSchema,
    Project: ProjectSchema,
    UpdateDeploymentRequest: UpdateDeploymentRequestSchema,
    Version: VersionSchema,
  })
  .get('/v1/processes', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.scriptProcessesListQuery,
    response: { 200: 'ListUserProcessesResponse' },
    detail: {
      tags: ['processes'],
      description:
        'List information about processes made by or on behalf of a user, such as process type and current status.',
      operationId: 'script.processes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.processes'],
          Oauth2c: ['https://www.googleapis.com/auth/script.processes'],
        },
      ],
    },
  })
  .get('/v1/processes:listScriptProcesses', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.scriptProcessesListScriptProcessesQuery,
    response: { 200: 'ListScriptProcessesResponse' },
    detail: {
      tags: ['processes'],
      description:
        "List information about a script's executed processes, such as process type and current status.",
      operationId: 'script.processes.listScriptProcesses',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.processes'],
          Oauth2c: ['https://www.googleapis.com/auth/script.processes'],
        },
      ],
    },
  })
  .post('/v1/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.scriptProjectsCreateQuery,
    body: 'CreateProjectRequest',
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new, empty script project with no script files and a base manifest file.',
      operationId: 'script.projects.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsGetParams,
    query: V1Model.scriptProjectsGetQuery,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description: "Gets a script project's metadata.",
      operationId: 'script.projects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/content', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsGetContentParams,
    query: V1Model.scriptProjectsGetContentQuery,
    response: { 200: 'Content' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the content of the script project, including the code source and metadata for each script file.',
      operationId: 'script.projects.getContent',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
    },
  })
  .put('/v1/projects/:scriptId/content', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsUpdateContentParams,
    query: V1Model.scriptProjectsUpdateContentQuery,
    body: 'Content',
    response: { 200: 'Content' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the content of the specified script project. This content is stored as the HEAD version, and is used when the script is executed as a trigger, in the script editor, in add-on preview mode, or as a web app or Apps Script API in development mode. This clears all the existing files in the project.',
      operationId: 'script.projects.updateContent',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/deployments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsDeploymentsListParams,
    query: V1Model.scriptProjectsDeploymentsListQuery,
    response: { 200: 'ListDeploymentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the deployments of an Apps Script project.',
      operationId: 'script.projects.deployments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments.readonly'],
        },
      ],
    },
  })
  .post('/v1/projects/:scriptId/deployments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsDeploymentsCreateParams,
    query: V1Model.scriptProjectsDeploymentsCreateQuery,
    body: 'DeploymentConfig',
    response: { 200: 'Deployment' },
    detail: {
      tags: ['projects'],
      description: 'Creates a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/deployments/:deploymentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsDeploymentsGetParams,
    query: V1Model.scriptProjectsDeploymentsGetQuery,
    response: { 200: 'Deployment' },
    detail: {
      tags: ['projects'],
      description: 'Gets a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments.readonly'],
        },
      ],
    },
  })
  .put('/v1/projects/:scriptId/deployments/:deploymentId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsDeploymentsUpdateParams,
    query: V1Model.scriptProjectsDeploymentsUpdateQuery,
    body: 'UpdateDeploymentRequest',
    response: { 200: 'Deployment' },
    detail: {
      tags: ['projects'],
      description: 'Updates a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
    },
  })
  .delete('/v1/projects/:scriptId/deployments/:deploymentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsDeploymentsDeleteParams,
    query: V1Model.scriptProjectsDeploymentsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a deployment of an Apps Script project.',
      operationId: 'script.projects.deployments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.deployments'],
          Oauth2c: ['https://www.googleapis.com/auth/script.deployments'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsGetMetricsParams,
    query: V1Model.scriptProjectsGetMetricsQuery,
    response: { 200: 'Metrics' },
    detail: {
      tags: ['projects'],
      description: 'Get metrics data for scripts, such as number of executions and active users.',
      operationId: 'script.projects.getMetrics',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.metrics'],
          Oauth2c: ['https://www.googleapis.com/auth/script.metrics'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsVersionsListParams,
    query: V1Model.scriptProjectsVersionsListQuery,
    response: { 200: 'ListVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List the versions of a script project.',
      operationId: 'script.projects.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
    },
  })
  .post('/v1/projects/:scriptId/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsVersionsCreateParams,
    query: V1Model.scriptProjectsVersionsCreateQuery,
    body: 'Version',
    response: { 200: 'Version' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new immutable version using the current code, with a unique version number.',
      operationId: 'script.projects.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
      ],
    },
  })
  .get('/v1/projects/:scriptId/versions/:versionNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.scriptProjectsVersionsGetParams,
    query: V1Model.scriptProjectsVersionsGetQuery,
    response: { 200: 'Version' },
    detail: {
      tags: ['projects'],
      description: 'Gets a version of a script project.',
      operationId: 'script.projects.versions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/script.projects.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/script.projects.readonly'],
        },
      ],
    },
  })
