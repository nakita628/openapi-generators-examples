import { Elysia, t } from 'elysia'
import {
  AppConnectionSchema,
  EmbeddingInputSchema,
  FlowRunSchema,
  GitRepoSchema,
  ProjectSchema,
  ProjectReleaseSchema,
  UserSchema,
  UserInvitationSchema,
  VariableSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AppConnection: AppConnectionSchema,
    EmbeddingInput: EmbeddingInputSchema,
    FlowRun: FlowRunSchema,
    GitRepo: GitRepoSchema,
    Project: ProjectSchema,
    ProjectRelease: ProjectReleaseSchema,
    User: UserSchema,
    UserInvitation: UserInvitationSchema,
    Variable: VariableSchema,
  })
  .get('/v1/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1FoldersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description: 'List folders',
      operationId: 'getV1Folders',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/folders', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1FoldersBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description: 'Create a new folder',
      operationId: 'postV1Folders',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/folders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1FoldersByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description: 'Get a folder by id',
      operationId: 'getV1FoldersById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/folders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1FoldersByIdParams,
    body: V1Model.postV1FoldersByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description: 'Update an existing folder',
      operationId: 'postV1FoldersById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/folders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1FoldersByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['folders'],
      description: 'Delete a folder',
      operationId: 'deleteV1FoldersById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1FlowsQuery,
    response: { 200: V1Model.getV1FlowsResponse200 },
    detail: {
      tags: ['flows'],
      description: 'List flows',
      operationId: 'getV1Flows',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/flows', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1FlowsBody,
    response: { 201: V1Model.postV1FlowsResponse201 },
    detail: {
      tags: ['flows'],
      description: 'Create a flow',
      operationId: 'postV1Flows',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/flows/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1FlowsByIdParams,
    query: V1Model.getV1FlowsByIdQuery,
    response: { 200: V1Model.getV1FlowsByIdResponse200 },
    detail: {
      tags: ['flows'],
      description: 'Get a flow by id',
      operationId: 'getV1FlowsById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/flows/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1FlowsByIdParams,
    body: V1Model.postV1FlowsByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['flows'],
      description: 'Apply an operation to a flow',
      operationId: 'postV1FlowsById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/flows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1FlowsByIdParams,
    response: { 204: V1Model.deleteV1FlowsByIdResponse204 },
    detail: {
      tags: ['flows'],
      description: 'Delete a flow',
      operationId: 'deleteV1FlowsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/flows/:id/template', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1FlowsByIdTemplateParams,
    query: V1Model.getV1FlowsByIdTemplateQuery,
    response: { 200: V1Model.getV1FlowsByIdTemplateResponse200 },
    detail: {
      tags: ['flows'],
      description: 'Export flow as template',
      operationId: 'getV1FlowsByIdTemplate',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/sample-data/test-step', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1SampleDataTestStepBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['sample-data'],
      operationId: 'postV1SampleDataTestStep',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/sample-data', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1SampleDataQuery,
    response: { 200: t.Void() },
    detail: { tags: ['sample-data'], operationId: 'getV1SampleData', security: [{ apiKey: [] }] },
  })
  .get('/v1/flow-runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1FlowRunsQuery,
    response: { 200: V1Model.getV1FlowRunsResponse200 },
    detail: {
      tags: ['flow-runs'],
      description: 'List Flow Runs',
      operationId: 'getV1FlowRuns',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/flow-runs/count-by-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1FlowRunsCountByStatusQuery,
    response: { 200: V1Model.getV1FlowRunsCountByStatusResponse200 },
    detail: {
      tags: ['flow-runs'],
      description: 'Count Flow Runs by Status',
      operationId: 'getV1FlowRunsCountByStatus',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/flow-runs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1FlowRunsByIdParams,
    response: { 200: 'FlowRun' },
    detail: {
      tags: ['flow-runs'],
      description: 'Get Flow Run',
      operationId: 'getV1FlowRunsById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/flow-runs/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1FlowRunsCancelBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['flow-runs'],
      description: 'Cancel multiple paused/queued flow runs',
      operationId: 'postV1FlowRunsCancel',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/app-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AppConnectionsQuery,
    response: { 200: V1Model.getV1AppConnectionsResponse200 },
    detail: {
      tags: ['app-connections'],
      description: 'List app connections',
      operationId: 'getV1AppConnections',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/app-connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AppConnectionsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['app-connections'],
      description: 'Upsert an app connection based on the app name',
      operationId: 'postV1AppConnections',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/app-connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AppConnectionsByIdParams,
    response: { 200: 'AppConnection' },
    detail: {
      tags: ['app-connections'],
      description: 'Get an app connection by id',
      operationId: 'getV1AppConnectionsById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/app-connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AppConnectionsByIdParams,
    body: V1Model.postV1AppConnectionsByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['app-connections'],
      description: 'Update an app connection value',
      operationId: 'postV1AppConnectionsById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/app-connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1AppConnectionsByIdParams,
    response: { 204: V1Model.deleteV1AppConnectionsByIdResponse204 },
    detail: {
      tags: ['app-connections'],
      description: 'Delete an app connection',
      operationId: 'deleteV1AppConnectionsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/app-connections/owners', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AppConnectionsOwnersQuery,
    response: { 200: V1Model.getV1AppConnectionsOwnersResponse200 },
    detail: {
      tags: ['app-connections'],
      description: 'List app connection owners',
      operationId: 'getV1AppConnectionsOwners',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/app-connections/replace', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AppConnectionsReplaceBody,
    response: { 204: V1Model.postV1AppConnectionsReplaceResponse204 },
    detail: {
      tags: ['app-connections'],
      description: 'Replace app connections',
      operationId: 'postV1AppConnectionsReplace',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/app-connections/oauth2/authorization-url', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AppConnectionsOauth2AuthorizationUrlBody,
    response: { 200: V1Model.postV1AppConnectionsOauth2AuthorizationUrlResponse200 },
    detail: {
      tags: ['app-connections'],
      description: 'Get OAuth2 authorization URL',
      operationId: 'postV1AppConnectionsOauth2AuthorizationUrl',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/variables', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1VariablesQuery,
    response: { 200: V1Model.getV1VariablesResponse200 },
    detail: {
      tags: ['variables'],
      description: 'List project variables',
      operationId: 'getV1Variables',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/variables', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1VariablesBody,
    response: { 201: 'Variable' },
    detail: {
      tags: ['variables'],
      description:
        'Create a project variable. Fails if a variable with the same name already exists.',
      operationId: 'postV1Variables',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/variables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1VariablesByIdParams,
    body: V1Model.postV1VariablesByIdBody,
    response: { 200: 'Variable' },
    detail: {
      tags: ['variables'],
      description: 'Update a project variable value or metadata. Name cannot be changed.',
      operationId: 'postV1VariablesById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/variables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1VariablesByIdParams,
    response: { 204: V1Model.deleteV1VariablesByIdResponse204 },
    detail: {
      tags: ['variables'],
      description: 'Delete a project variable',
      operationId: 'deleteV1VariablesById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1PlatformsByIdParams,
    response: { 200: V1Model.getV1PlatformsByIdResponse200 },
    detail: {
      tags: ['platforms'],
      description: 'Get a platform by id',
      operationId: 'getV1PlatformsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/projects/:projectId/mcp-server', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1ProjectsByProjectIdMcpServerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Get an MCP server by ID',
      operationId: 'getV1ProjectsByProjectIdMcpServer',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/projects/:projectId/mcp-server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1ProjectsByProjectIdMcpServerParams,
    body: V1Model.postV1ProjectsByProjectIdMcpServerBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Update the project MCP server configuration',
      operationId: 'postV1ProjectsByProjectIdMcpServer',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/projects/:projectId/mcp-server/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1ProjectsByProjectIdMcpServerRotateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Rotate the MCP server token',
      operationId: 'postV1ProjectsByProjectIdMcpServerRotate',
    },
  })
  .get('/v1/mcp-server', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Get the platform MCP server configuration',
      operationId: 'getV1McpServer',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/mcp-server', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1McpServerBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Update the platform MCP server configuration',
      operationId: 'postV1McpServer',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/mcp-server/rotate', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['mcp'],
      description: 'Rotate the platform MCP server token',
      operationId: 'postV1McpServerRotate',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/mcp-oauth/approve', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1McpOauthApproveBody,
    response: { 200: t.Void() },
    detail: { tags: ['mcp-oauth'], operationId: 'postV1McpOauthApprove' },
  })
  .post('/v1/projects/:projectId/agent-tools/mcp/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1ProjectsByProjectIdAgentToolsMcpValidateParams,
    body: V1Model.postV1ProjectsByProjectIdAgentToolsMcpValidateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      description:
        'Probe an external MCP server configured as an agent tool and return its tool names. The outbound call is routed through the SSRF-filtered safeHttp axios; all failure modes collapse to a single generic error so the response cannot be used for port or network reconnaissance.',
      operationId: 'postV1ProjectsByProjectIdAgentToolsMcpValidate',
    },
  })
  .get('/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1UsersQuery,
    response: { 200: V1Model.getV1UsersResponse200 },
    detail: {
      tags: ['users'],
      description: 'List users',
      operationId: 'getV1Users',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1UsersByIdParams,
    response: { 200: V1Model.getV1UsersByIdResponse200 },
    detail: {
      tags: ['users'],
      description: 'Get a user by id',
      operationId: 'getV1UsersById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1UsersByIdParams,
    body: V1Model.postV1UsersByIdBody,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Update user',
      operationId: 'postV1UsersById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1UsersByIdParams,
    response: { 204: V1Model.deleteV1UsersByIdResponse204 },
    detail: {
      tags: ['users'],
      description: 'Delete user',
      operationId: 'deleteV1UsersById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/user-invitations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1UserInvitationsQuery,
    response: { 200: V1Model.getV1UserInvitationsResponse200 },
    detail: {
      tags: ['user-invitations'],
      operationId: 'getV1UserInvitations',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/user-invitations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1UserInvitationsBody,
    response: { 201: V1Model.postV1UserInvitationsResponse201 },
    detail: {
      tags: ['user-invitations'],
      description:
        'Send a user invitation to a user. If the user already has an invitation, the invitation will be updated.',
      operationId: 'postV1UserInvitations',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/user-invitations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1UserInvitationsByIdParams,
    response: { 204: V1Model.deleteV1UserInvitationsByIdResponse204 },
    detail: {
      tags: ['user-invitations'],
      operationId: 'deleteV1UserInvitationsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/worker-machines/queue-metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getV1WorkerMachinesQueueMetricsResponse200 },
    detail: { tags: ['worker-machines'], operationId: 'getV1WorkerMachinesQueueMetrics' },
  })
  .get('/v1/tables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TablesByIdParams,
    response: { 200: V1Model.getV1TablesByIdResponse200 },
    detail: {
      tags: ['tables'],
      description: 'Get a table by id',
      operationId: 'getV1TablesById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/tables/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TablesByIdParams,
    body: V1Model.postV1TablesByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['tables'],
      description: 'Update a table',
      operationId: 'postV1TablesById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/tables/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1TablesByIdParams,
    response: { 204: V1Model.deleteV1TablesByIdResponse204 },
    detail: {
      tags: ['tables'],
      description: 'Delete a table',
      operationId: 'deleteV1TablesById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/tables', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1TablesQuery,
    response: { 200: V1Model.getV1TablesResponse200 },
    detail: {
      tags: ['tables'],
      description: 'List tables',
      operationId: 'getV1Tables',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/tables/:id/template', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TablesByIdTemplateParams,
    response: { 200: V1Model.getV1TablesByIdTemplateResponse200 },
    detail: {
      tags: ['tables'],
      description: 'Export table as template',
      operationId: 'getV1TablesByIdTemplate',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/tables/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1TablesCountQuery,
    response: { 200: V1Model.getV1TablesCountResponse200 },
    detail: {
      tags: ['tables'],
      description: 'Count tables',
      operationId: 'getV1TablesCount',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/tables/:id/export', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TablesByIdExportParams,
    response: { 200: V1Model.getV1TablesByIdExportResponse200 },
    detail: {
      tags: ['tables'],
      description: 'Export a table',
      operationId: 'getV1TablesByIdExport',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/tables/:id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TablesByIdWebhooksParams,
    body: V1Model.postV1TablesByIdWebhooksBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['tables'],
      description: 'Create a table webhook',
      operationId: 'postV1TablesByIdWebhooks',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/tables/:id/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1TablesByIdWebhooksByWebhookIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['tables'],
      description: 'Delete a table webhook',
      operationId: 'deleteV1TablesByIdWebhooksByWebhookId',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/tables/:id/clear', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TablesByIdClearParams,
    response: { 204: V1Model.postV1TablesByIdClearResponse204 },
    detail: {
      tags: ['tables'],
      description: 'Clear all records from a table',
      operationId: 'postV1TablesByIdClear',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/records/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1RecordsByIdParams,
    body: V1Model.postV1RecordsByIdBody,
    response: { 200: V1Model.postV1RecordsByIdResponse200 },
    detail: {
      tags: ['records'],
      description: 'Update a record',
      operationId: 'postV1RecordsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/records', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1RecordsQuery,
    response: { 200: V1Model.getV1RecordsResponse200 },
    detail: {
      tags: ['records'],
      description: 'List records',
      operationId: 'getV1Records',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/records', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.deleteV1RecordsBody,
    response: { 200: V1Model.deleteV1RecordsResponse200 },
    detail: {
      tags: ['records'],
      description: 'Delete records',
      operationId: 'deleteV1Records',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/knowledge-base/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1KnowledgeBaseFilesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'List knowledge base files for the project',
      operationId: 'getV1KnowledgeBaseFiles',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/knowledge-base/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1KnowledgeBaseFilesBody,
    response: { 201: V1Model.postV1KnowledgeBaseFilesResponse201 },
    detail: {
      tags: ['knowledge-base'],
      description: 'Register a file for knowledge base ingestion',
      operationId: 'postV1KnowledgeBaseFiles',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/knowledge-base/files/upload', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.postV1KnowledgeBaseFilesUploadQuery,
    body: V1Model.postV1KnowledgeBaseFilesUploadBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'Upload a file and create a knowledge base file record',
      operationId: 'postV1KnowledgeBaseFilesUpload',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/knowledge-base/files/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1KnowledgeBaseFilesByIdParams,
    query: V1Model.deleteV1KnowledgeBaseFilesByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'Delete a knowledge base file and all its chunks',
      operationId: 'deleteV1KnowledgeBaseFilesById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/knowledge-base/files/:id/chunks/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1KnowledgeBaseFilesByIdChunksCountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'Get the number of chunks for a knowledge base file',
      operationId: 'getV1KnowledgeBaseFilesByIdChunksCount',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/knowledge-base/files/:id/extract-chunks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1KnowledgeBaseFilesByIdExtractChunksParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'Extract text chunks from a knowledge base file',
      operationId: 'postV1KnowledgeBaseFilesByIdExtractChunks',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/knowledge-base/files/:id/store-chunks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1KnowledgeBaseFilesByIdStoreChunksParams,
    body: V1Model.postV1KnowledgeBaseFilesByIdStoreChunksBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description:
        'Store or update chunks for a knowledge base file. Provide id to update existing chunks, or content to create new ones.',
      operationId: 'postV1KnowledgeBaseFilesByIdStoreChunks',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/knowledge-base/files/:id/chunks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1KnowledgeBaseFilesByIdChunksParams,
    query: V1Model.getV1KnowledgeBaseFilesByIdChunksQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'List chunks for a knowledge base file, optionally filtered by embedding status',
      operationId: 'getV1KnowledgeBaseFilesByIdChunks',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/knowledge-base/files/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1KnowledgeBaseFilesSearchBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['knowledge-base'],
      description: 'Search knowledge base using vector similarity',
      operationId: 'postV1KnowledgeBaseFilesSearch',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1TemplatesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'Get a template.',
      operationId: 'getV1TemplatesById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1TemplatesByIdParams,
    body: V1Model.postV1TemplatesByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'Update a template.',
      operationId: 'postV1TemplatesById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1TemplatesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'Delete a template.',
      operationId: 'deleteV1TemplatesById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/templates/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'Get categories of templates.',
      operationId: 'getV1TemplatesCategories',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1TemplatesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'List templates.',
      operationId: 'getV1Templates',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1TemplatesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['templates'],
      description: 'Create a template.',
      operationId: 'postV1Templates',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1ProjectsQuery,
    response: { 200: V1Model.getV1ProjectsResponse200 },
    detail: { tags: ['projects'], operationId: 'getV1Projects', security: [{ apiKey: [] }] },
  })
  .post('/v1/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1ProjectsBody,
    response: { 201: 'Project' },
    detail: { tags: ['projects'], operationId: 'postV1Projects', security: [{ apiKey: [] }] },
  })
  .post('/v1/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1ProjectsByProjectIdParams,
    body: V1Model.postV1ProjectsByProjectIdBody,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      operationId: 'postV1ProjectsByProjectId',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1ProjectsByProjectIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      operationId: 'deleteV1ProjectsByProjectId',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/project-members', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1ProjectMembersQuery,
    response: { 200: V1Model.getV1ProjectMembersResponse200 },
    detail: {
      tags: ['project-members'],
      operationId: 'getV1ProjectMembers',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/project-members/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1ProjectMembersByIdParams,
    response: { 204: V1Model.deleteV1ProjectMembersByIdResponse204 },
    detail: {
      tags: ['project-members'],
      operationId: 'deleteV1ProjectMembersById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/pieces', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1PiecesBody,
    response: { 201: V1Model.postV1PiecesResponse201 },
    detail: {
      tags: ['pieces'],
      summary: 'Add a piece to a platform',
      description: 'Add a piece to a platform',
      operationId: 'postV1Pieces',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/git-repos', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1GitReposBody,
    response: { 201: 'GitRepo' },
    detail: {
      tags: ['git-repos'],
      description: 'Upsert a git repository information for a project.',
      operationId: 'postV1GitRepos',
    },
  })
  .get('/v1/event-destinations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1EventDestinationsQuery,
    response: { 200: V1Model.getV1EventDestinationsResponse200 },
    detail: {
      tags: ['event-destinations'],
      description: 'List event destinations',
      operationId: 'getV1EventDestinations',
    },
  })
  .get('/v1/project-roles/:id/project-members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1ProjectRolesByIdProjectMembersParams,
    query: V1Model.getV1ProjectRolesByIdProjectMembersQuery,
    response: { 200: V1Model.getV1ProjectRolesByIdProjectMembersResponse200 },
    detail: {
      tags: ['project-members'],
      operationId: 'getV1ProjectRolesByIdProjectMembers',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/project-releases', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1ProjectReleasesBody,
    response: { 201: 'ProjectRelease' },
    detail: {
      tags: ['project-releases'],
      operationId: 'postV1ProjectReleases',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/global-connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1GlobalConnectionsQuery,
    response: { 200: V1Model.getV1GlobalConnectionsResponse200 },
    detail: {
      tags: ['global-connections'],
      operationId: 'getV1GlobalConnections',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/global-connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1GlobalConnectionsBody,
    response: { 201: 'AppConnection' },
    detail: {
      tags: ['global-connections'],
      operationId: 'postV1GlobalConnections',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/global-connections/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1GlobalConnectionsByIdParams,
    body: V1Model.postV1GlobalConnectionsByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['global-connections'],
      operationId: 'postV1GlobalConnectionsById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/global-connections/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1GlobalConnectionsByIdParams,
    response: { 204: V1Model.deleteV1GlobalConnectionsByIdResponse204 },
    detail: {
      tags: ['global-connections'],
      operationId: 'deleteV1GlobalConnectionsById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/embed-subdomain/allowed-embed-origins', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmbeddingInput',
    response: { 200: V1Model.postV1EmbedSubdomainAllowedEmbedOriginsResponse200 },
    detail: {
      tags: ['embedding'],
      description:
        'Add origins to the list allowed to embed this platform in an iframe. Existing origins are preserved; duplicates are ignored.',
      operationId: 'postV1EmbedSubdomainAllowedEmbedOrigins',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/agents/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AgentsConversationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'getV1AgentsConversations',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/agents/conversations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AgentsConversationsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'postV1AgentsConversations',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/agents/conversations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AgentsConversationsByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'getV1AgentsConversationsById',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/agents/conversations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AgentsConversationsByIdParams,
    body: V1Model.postV1AgentsConversationsByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'postV1AgentsConversationsById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/agents/conversations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1AgentsConversationsByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'deleteV1AgentsConversationsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/agents/conversations/:id/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AgentsConversationsByIdMessagesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'getV1AgentsConversationsByIdMessages',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/agents/conversations/:id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AgentsConversationsByIdMessagesParams,
    body: V1Model.postV1AgentsConversationsByIdMessagesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'postV1AgentsConversationsByIdMessages',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/agents/tool-approvals/:gateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AgentsToolApprovalsByGateIdParams,
    body: V1Model.postV1AgentsToolApprovalsByGateIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['agent'],
      operationId: 'postV1AgentsToolApprovalsByGateId',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/platform-configurations', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1PlatformConfigurationsBody,
    response: { 200: V1Model.postV1PlatformConfigurationsResponse200 },
    detail: {
      tags: ['platform-configuration'],
      description:
        'Update platform settings, including the default chat model and whether specific AI models are visible to builders.',
      operationId: 'postV1PlatformConfigurations',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-providers/configs', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getV1AiProvidersConfigsResponse200 },
    detail: {
      tags: ['ai-providers'],
      description:
        'List the AI provider keys connected to the platform. Secrets are never returned.',
      operationId: 'getV1AiProvidersConfigs',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-providers/configs/:id/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AiProvidersConfigsByIdModelsParams,
    response: { 200: V1Model.getV1AiProvidersConfigsByIdModelsResponse200 },
    detail: {
      tags: ['ai-providers'],
      description: 'List the models an AI provider key can run.',
      operationId: 'getV1AiProvidersConfigsByIdModels',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-providers/configs/:id/suggested-models', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AiProvidersConfigsByIdSuggestedModelsParams,
    response: { 200: V1Model.getV1AiProvidersConfigsByIdSuggestedModelsResponse200 },
    detail: {
      tags: ['ai-providers'],
      description:
        'Suggest model ids for a key whose provider has no model list (Other, OpenAI compatible).',
      operationId: 'getV1AiProvidersConfigsByIdSuggestedModels',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-providers/model-options/platform', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AiProvidersModelOptionsPlatformQuery,
    response: { 200: V1Model.getV1AiProvidersModelOptionsPlatformResponse200 },
    detail: {
      tags: ['ai-providers'],
      description:
        'List every model the platform can offer for a surface (chat or flows), grouped by key.',
      operationId: 'getV1AiProvidersModelOptionsPlatform',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/ai-providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AiProvidersBody,
    response: { 200: V1Model.postV1AiProvidersResponse200 },
    detail: {
      tags: ['ai-providers'],
      description:
        'Connect a new AI provider key. The credentials are checked with the provider before saving.',
      operationId: 'postV1AiProviders',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/ai-providers/:id/recheck', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AiProvidersByIdRecheckParams,
    response: { 200: V1Model.postV1AiProvidersByIdRecheckResponse200 },
    detail: {
      tags: ['ai-providers'],
      description: 'Check an AI provider key against its provider again and return its status.',
      operationId: 'postV1AiProvidersByIdRecheck',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/ai-providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AiProvidersByIdParams,
    body: V1Model.postV1AiProvidersByIdBody,
    response: { 200: V1Model.postV1AiProvidersByIdResponse200 },
    detail: {
      tags: ['ai-providers'],
      description:
        'Update an AI provider key: its name, credentials, model scope or project access.',
      operationId: 'postV1AiProvidersById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/ai-providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1AiProvidersByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ai-providers'],
      description: 'Delete an AI provider key. Fails while a tier still uses it.',
      operationId: 'deleteV1AiProvidersById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/platform-model-tiers/admin', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getV1PlatformModelTiersAdminResponse200 },
    detail: {
      tags: ['ai-model-tiers'],
      description: 'List the platform model tiers with their main model and fallbacks.',
      operationId: 'getV1PlatformModelTiersAdmin',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/platform-model-tiers', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1PlatformModelTiersBody,
    response: { 200: V1Model.postV1PlatformModelTiersResponse200 },
    detail: {
      tags: ['ai-model-tiers'],
      description: 'Create a model tier: a named main model with fallbacks that builders pick.',
      operationId: 'postV1PlatformModelTiers',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/platform-model-tiers/reorder', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1PlatformModelTiersReorderBody,
    response: { 200: V1Model.postV1PlatformModelTiersReorderResponse200 },
    detail: {
      tags: ['ai-model-tiers'],
      description: 'Set the order tiers appear in for builders.',
      operationId: 'postV1PlatformModelTiersReorder',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/platform-model-tiers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1PlatformModelTiersByIdParams,
    body: V1Model.postV1PlatformModelTiersByIdBody,
    response: { 200: V1Model.postV1PlatformModelTiersByIdResponse200 },
    detail: {
      tags: ['ai-model-tiers'],
      description: 'Update a model tier: its name, models, fallbacks or default flags.',
      operationId: 'postV1PlatformModelTiersById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/platform-model-tiers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1PlatformModelTiersByIdParams,
    query: V1Model.deleteV1PlatformModelTiersByIdQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['ai-model-tiers'],
      description: 'Delete a model tier.',
      operationId: 'deleteV1PlatformModelTiersById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-tools', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getV1AiToolsResponse200 },
    detail: {
      tags: ['ai-capabilities'],
      description:
        'List the configured AI capabilities (web search, web scraping, image generation, embeddings). Secrets are never returned.',
      operationId: 'getV1AiTools',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/ai-tools', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.postV1AiToolsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai-capabilities'],
      description:
        'Set up an AI capability with a service API key or one of your AI provider keys.',
      operationId: 'postV1AiTools',
      security: [{ apiKey: [] }],
    },
  })
  .post('/v1/ai-tools/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postV1AiToolsByIdParams,
    body: V1Model.postV1AiToolsByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai-capabilities'],
      description: 'Update an AI capability, for example to turn it back on with its saved key.',
      operationId: 'postV1AiToolsById',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/v1/ai-tools/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteV1AiToolsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['ai-capabilities'],
      description: 'Reset an AI capability so it falls back to the default AI provider.',
      operationId: 'deleteV1AiToolsById',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-usage/overview', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AiUsageOverviewQuery,
    response: { 200: V1Model.getV1AiUsageOverviewResponse200 },
    detail: {
      tags: ['ai-usage'],
      description: 'AI spend and calls for a period, with totals, trend and top items.',
      operationId: 'getV1AiUsageOverview',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-usage/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1AiUsageItemsQuery,
    response: { 200: V1Model.getV1AiUsageItemsResponse200 },
    detail: {
      tags: ['ai-usage'],
      description: 'AI spend broken down by project, flow, agent, user, key or model.',
      operationId: 'getV1AiUsageItems',
      security: [{ apiKey: [] }],
    },
  })
  .get('/v1/ai-usage/items/:dimension/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1AiUsageItemsByDimensionByIdParams,
    query: V1Model.getV1AiUsageItemsByDimensionByIdQuery,
    response: { 200: V1Model.getV1AiUsageItemsByDimensionByIdResponse200 },
    detail: {
      tags: ['ai-usage'],
      description: 'AI spend for one project, flow, agent, user, key or model.',
      operationId: 'getV1AiUsageItemsByDimensionById',
      security: [{ apiKey: [] }],
    },
  })
