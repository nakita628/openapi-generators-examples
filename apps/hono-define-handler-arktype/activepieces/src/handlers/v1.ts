import { Hono } from 'hono'
import {
  getV1FoldersHandler,
  postV1FoldersHandler,
  getV1FoldersIdHandler,
  postV1FoldersIdHandler,
  deleteV1FoldersIdHandler,
  getV1FlowsHandler,
  postV1FlowsHandler,
  getV1FlowsIdHandler,
  postV1FlowsIdHandler,
  deleteV1FlowsIdHandler,
  getV1FlowsIdTemplateHandler,
  postV1SampleDataTestStepHandler,
  getV1SampleDataHandler,
  getV1FlowRunsHandler,
  getV1FlowRunsCountByStatusHandler,
  getV1FlowRunsIdHandler,
  postV1FlowRunsCancelHandler,
  getV1AppConnectionsHandler,
  postV1AppConnectionsHandler,
  getV1AppConnectionsIdHandler,
  postV1AppConnectionsIdHandler,
  deleteV1AppConnectionsIdHandler,
  getV1AppConnectionsOwnersHandler,
  postV1AppConnectionsReplaceHandler,
  postV1AppConnectionsOauth2AuthorizationUrlHandler,
  getV1VariablesHandler,
  postV1VariablesHandler,
  postV1VariablesIdHandler,
  deleteV1VariablesIdHandler,
  getV1PlatformsIdHandler,
  getV1ProjectsProjectIdMcpServerHandler,
  postV1ProjectsProjectIdMcpServerHandler,
  postV1ProjectsProjectIdMcpServerRotateHandler,
  getV1McpServerHandler,
  postV1McpServerHandler,
  postV1McpServerRotateHandler,
  postV1McpOauthApproveHandler,
  postV1ProjectsProjectIdAgentToolsMcpValidateHandler,
  getV1UsersHandler,
  getV1UsersIdHandler,
  postV1UsersIdHandler,
  deleteV1UsersIdHandler,
  getV1UserInvitationsHandler,
  postV1UserInvitationsHandler,
  deleteV1UserInvitationsIdHandler,
  getV1WorkerMachinesQueueMetricsHandler,
  getV1TablesIdHandler,
  postV1TablesIdHandler,
  deleteV1TablesIdHandler,
  getV1TablesHandler,
  getV1TablesIdTemplateHandler,
  getV1TablesCountHandler,
  getV1TablesIdExportHandler,
  postV1TablesIdWebhooksHandler,
  deleteV1TablesIdWebhooksWebhookIdHandler,
  postV1TablesIdClearHandler,
  postV1RecordsIdHandler,
  getV1RecordsHandler,
  deleteV1RecordsHandler,
  getV1KnowledgeBaseFilesHandler,
  postV1KnowledgeBaseFilesHandler,
  postV1KnowledgeBaseFilesUploadHandler,
  deleteV1KnowledgeBaseFilesIdHandler,
  getV1KnowledgeBaseFilesIdChunksCountHandler,
  postV1KnowledgeBaseFilesIdExtractChunksHandler,
  postV1KnowledgeBaseFilesIdStoreChunksHandler,
  getV1KnowledgeBaseFilesIdChunksHandler,
  postV1KnowledgeBaseFilesSearchHandler,
  getV1TemplatesIdHandler,
  postV1TemplatesIdHandler,
  deleteV1TemplatesIdHandler,
  getV1TemplatesCategoriesHandler,
  getV1TemplatesHandler,
  postV1TemplatesHandler,
  getV1ProjectsHandler,
  postV1ProjectsHandler,
  postV1ProjectsIdHandler,
  deleteV1ProjectsIdHandler,
  getV1ProjectMembersHandler,
  deleteV1ProjectMembersIdHandler,
  postV1PiecesHandler,
  postV1GitReposHandler,
  getV1EventDestinationsHandler,
  getV1ProjectRolesIdProjectMembersHandler,
  postV1ProjectReleasesHandler,
  getV1GlobalConnectionsHandler,
  postV1GlobalConnectionsHandler,
  postV1GlobalConnectionsIdHandler,
  deleteV1GlobalConnectionsIdHandler,
  postV1EmbedSubdomainAllowedEmbedOriginsHandler,
  getV1AgentsConversationsHandler,
  postV1AgentsConversationsHandler,
  getV1AgentsConversationsIdHandler,
  postV1AgentsConversationsIdHandler,
  deleteV1AgentsConversationsIdHandler,
  getV1AgentsConversationsIdMessagesHandler,
  postV1AgentsConversationsIdMessagesHandler,
  postV1AgentsToolApprovalsGateIdHandler,
  postV1PlatformConfigurationsHandler,
  getV1AiProvidersConfigsHandler,
  getV1AiProvidersConfigsIdModelsHandler,
  getV1AiProvidersConfigsIdSuggestedModelsHandler,
  getV1AiProvidersModelOptionsPlatformHandler,
  postV1AiProvidersHandler,
  postV1AiProvidersIdRecheckHandler,
  postV1AiProvidersIdHandler,
  deleteV1AiProvidersIdHandler,
  getV1PlatformModelTiersAdminHandler,
  postV1PlatformModelTiersHandler,
  postV1PlatformModelTiersReorderHandler,
  postV1PlatformModelTiersIdHandler,
  deleteV1PlatformModelTiersIdHandler,
  getV1AiToolsHandler,
  postV1AiToolsHandler,
  postV1AiToolsIdHandler,
  deleteV1AiToolsIdHandler,
  getV1AiUsageOverviewHandler,
  getV1AiUsageItemsHandler,
  getV1AiUsageItemsDimensionIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    getV1FoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/folders',
    postV1FoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/folders/:id',
    getV1FoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/folders/:id',
    postV1FoldersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/folders/:id',
    deleteV1FoldersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows',
    getV1FlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows',
    postV1FlowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/:id',
    getV1FlowsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flows/:id',
    postV1FlowsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/flows/:id',
    deleteV1FlowsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flows/:id/template',
    getV1FlowsIdTemplateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sample-data/test-step',
    postV1SampleDataTestStepHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sample-data',
    getV1SampleDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flow-runs',
    getV1FlowRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flow-runs/count-by-status',
    getV1FlowRunsCountByStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/flow-runs/:id',
    getV1FlowRunsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/flow-runs/cancel',
    postV1FlowRunsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/app-connections',
    getV1AppConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/app-connections',
    postV1AppConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/app-connections/:id',
    getV1AppConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/app-connections/:id',
    postV1AppConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/app-connections/:id',
    deleteV1AppConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/app-connections/owners',
    getV1AppConnectionsOwnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/app-connections/replace',
    postV1AppConnectionsReplaceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    postV1AppConnectionsOauth2AuthorizationUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/variables',
    getV1VariablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/variables',
    postV1VariablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/variables/:id',
    postV1VariablesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/variables/:id',
    deleteV1VariablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/platforms/:id',
    getV1PlatformsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    getV1ProjectsProjectIdMcpServerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    postV1ProjectsProjectIdMcpServerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    postV1ProjectsProjectIdMcpServerRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/mcp-server',
    getV1McpServerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mcp-server',
    postV1McpServerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mcp-server/rotate',
    postV1McpServerRotateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/mcp-oauth/approve',
    postV1McpOauthApproveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    postV1ProjectsProjectIdAgentToolsMcpValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users',
    getV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:id',
    getV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/:id',
    postV1UsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/:id',
    deleteV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/user-invitations',
    getV1UserInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/user-invitations',
    postV1UserInvitationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/user-invitations/:id',
    deleteV1UserInvitationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/worker-machines/queue-metrics',
    getV1WorkerMachinesQueueMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tables/:id',
    getV1TablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tables/:id',
    postV1TablesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tables/:id',
    deleteV1TablesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tables',
    getV1TablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tables/:id/template',
    getV1TablesIdTemplateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tables/count',
    getV1TablesCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tables/:id/export',
    getV1TablesIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tables/:id/webhooks',
    postV1TablesIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    deleteV1TablesIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tables/:id/clear',
    postV1TablesIdClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/records/:id',
    postV1RecordsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/records',
    getV1RecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/records',
    deleteV1RecordsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/knowledge-base/files',
    getV1KnowledgeBaseFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/knowledge-base/files',
    postV1KnowledgeBaseFilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/knowledge-base/files/upload',
    postV1KnowledgeBaseFilesUploadHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    deleteV1KnowledgeBaseFilesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    getV1KnowledgeBaseFilesIdChunksCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    postV1KnowledgeBaseFilesIdExtractChunksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    postV1KnowledgeBaseFilesIdStoreChunksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    getV1KnowledgeBaseFilesIdChunksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/knowledge-base/files/search',
    postV1KnowledgeBaseFilesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/:id',
    getV1TemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:id',
    postV1TemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/templates/:id',
    deleteV1TemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates/categories',
    getV1TemplatesCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/templates',
    getV1TemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates',
    postV1TemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects',
    getV1ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects',
    postV1ProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:id',
    postV1ProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:id',
    deleteV1ProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/project-members',
    getV1ProjectMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/project-members/:id',
    deleteV1ProjectMembersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/pieces',
    postV1PiecesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/git-repos',
    postV1GitReposHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/event-destinations',
    getV1EventDestinationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/project-roles/:id/project-members',
    getV1ProjectRolesIdProjectMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/project-releases',
    postV1ProjectReleasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/global-connections',
    getV1GlobalConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/global-connections',
    postV1GlobalConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/global-connections/:id',
    postV1GlobalConnectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/global-connections/:id',
    deleteV1GlobalConnectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/embed-subdomain/allowed-embed-origins',
    postV1EmbedSubdomainAllowedEmbedOriginsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/conversations',
    getV1AgentsConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents/conversations',
    postV1AgentsConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/conversations/:id',
    getV1AgentsConversationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents/conversations/:id',
    postV1AgentsConversationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/agents/conversations/:id',
    deleteV1AgentsConversationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    getV1AgentsConversationsIdMessagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    postV1AgentsConversationsIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    postV1AgentsToolApprovalsGateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/platform-configurations',
    postV1PlatformConfigurationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-providers/configs',
    getV1AiProvidersConfigsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-providers/configs/:id/models',
    getV1AiProvidersConfigsIdModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    getV1AiProvidersConfigsIdSuggestedModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    getV1AiProvidersModelOptionsPlatformHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ai-providers',
    postV1AiProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ai-providers/:id/recheck',
    postV1AiProvidersIdRecheckHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ai-providers/:id',
    postV1AiProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ai-providers/:id',
    deleteV1AiProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/platform-model-tiers/admin',
    getV1PlatformModelTiersAdminHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/platform-model-tiers',
    postV1PlatformModelTiersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    postV1PlatformModelTiersReorderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/platform-model-tiers/:id',
    postV1PlatformModelTiersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    deleteV1PlatformModelTiersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-tools',
    getV1AiToolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ai-tools',
    postV1AiToolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ai-tools/:id',
    postV1AiToolsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ai-tools/:id',
    deleteV1AiToolsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-usage/overview',
    getV1AiUsageOverviewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-usage/items',
    getV1AiUsageItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    getV1AiUsageItemsDimensionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
