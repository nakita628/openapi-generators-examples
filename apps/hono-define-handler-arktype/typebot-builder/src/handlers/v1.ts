import { Hono } from 'hono'
import {
  getV1TypebotsTypebotIdLinkedTypebotsHandler,
  getV1TypebotsTypebotIdAnalyticsInDepthDataHandler,
  getV1TypebotsTypebotIdAnalyticsStatsHandler,
  patchV1WorkspacesWorkspaceIdSpacesSpaceIdHandler,
  getV1WorkspacesHandler,
  postV1WorkspacesHandler,
  getV1WorkspacesWorkspaceIdHandler,
  deleteV1WorkspacesWorkspaceIdHandler,
  patchV1WorkspacesWorkspaceIdHandler,
  getV1WorkspacesWorkspaceIdMembersHandler,
  getV1WorkspacesWorkspaceIdInvitationsHandler,
  getV1TypebotsHandler,
  postV1TypebotsHandler,
  getV1TypebotsTypebotIdHandler,
  deleteV1TypebotsTypebotIdHandler,
  patchV1TypebotsTypebotIdHandler,
  postV1TypebotsTypebotIdPublishHandler,
  postV1TypebotsTypebotIdUnpublishHandler,
  getV1TypebotsTypebotIdPublishedTypebotHandler,
  postV1TypebotsImportHandler,
  getV1TypebotsTypebotIdWebhookBlocksHandler,
  getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleHandler,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeHandler,
  postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeHandler,
  getV1TypebotsTypebotIdResultsHandler,
  deleteV1TypebotsTypebotIdResultsHandler,
  getV1TypebotsTypebotIdResultsResultIdHandler,
  getV1TypebotsTypebotIdResultsResultIdTranscriptHandler,
  getV1TypebotsTypebotIdResultsResultIdLogsHandler,
  getV1ThemeTemplatesHandler,
  putV1ThemeTemplatesThemeTemplateIdHandler,
  deleteV1ThemeTemplatesThemeTemplateIdHandler,
  getV1TypebotsTypebotIdCollaboratorsHandler,
  getV1CustomDomainsHandler,
  postV1CustomDomainsHandler,
  deleteV1CustomDomainsNameHandler,
  getV1CustomDomainsNameVerifyHandler,
  getV1WhatsappPreviewWebhookHandler,
  postV1WhatsappPreviewWebhookHandler,
  postV1TypebotsTypebotIdWhatsappStartPreviewHandler,
  getV1FoldersFolderIdHandler,
  deleteV1FoldersFolderIdHandler,
  patchV1FoldersFolderIdHandler,
  getV1FoldersHandler,
  postV1FoldersHandler,
  patchV1UsersMeHandler,
  getV1UsersMeApiTokensHandler,
  postV1UsersMeApiTokensHandler,
  deleteV1UsersMeApiTokensTokenIdHandler,
  postV1SessionsSessionIdContinueChatHandler,
  postV1TypebotsTypebotIdPreviewStartChatHandler,
  postV1TemplatesTemplateSlugPreviewStartChatHandler,
  getV1BillingUsageHandler,
  getV1BillingInvoicesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/typebots/:typebotId/linkedTypebots',
    getV1TypebotsTypebotIdLinkedTypebotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/analytics/inDepthData',
    getV1TypebotsTypebotIdAnalyticsInDepthDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/analytics/stats',
    getV1TypebotsTypebotIdAnalyticsStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workspaces/:workspaceId/spaces/:spaceId',
    patchV1WorkspacesWorkspaceIdSpacesSpaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspaces',
    getV1WorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workspaces',
    postV1WorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspaces/:workspaceId',
    getV1WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workspaces/:workspaceId',
    deleteV1WorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workspaces/:workspaceId',
    patchV1WorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspaces/:workspaceId/members',
    getV1WorkspacesWorkspaceIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workspaces/:workspaceId/invitations',
    getV1WorkspacesWorkspaceIdInvitationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots',
    getV1TypebotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots',
    postV1TypebotsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId',
    getV1TypebotsTypebotIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/typebots/:typebotId',
    deleteV1TypebotsTypebotIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/typebots/:typebotId',
    patchV1TypebotsTypebotIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/publish',
    postV1TypebotsTypebotIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/unpublish',
    postV1TypebotsTypebotIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/publishedTypebot',
    getV1TypebotsTypebotIdPublishedTypebotHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/import',
    postV1TypebotsImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks',
    getV1TypebotsTypebotIdWebhookBlocksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/getResultExample',
    getV1TypebotsTypebotIdWebhookBlocksBlockIdGetResultExampleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/subscribe',
    postV1TypebotsTypebotIdWebhookBlocksBlockIdSubscribeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/webhookBlocks/:blockId/unsubscribe',
    postV1TypebotsTypebotIdWebhookBlocksBlockIdUnsubscribeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/results',
    getV1TypebotsTypebotIdResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/typebots/:typebotId/results',
    deleteV1TypebotsTypebotIdResultsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId',
    getV1TypebotsTypebotIdResultsResultIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/transcript',
    getV1TypebotsTypebotIdResultsResultIdTranscriptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/results/:resultId/logs',
    getV1TypebotsTypebotIdResultsResultIdLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/themeTemplates',
    getV1ThemeTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/themeTemplates/:themeTemplateId',
    putV1ThemeTemplatesThemeTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/themeTemplates/:themeTemplateId',
    deleteV1ThemeTemplatesThemeTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/typebots/:typebotId/collaborators',
    getV1TypebotsTypebotIdCollaboratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-domains',
    getV1CustomDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/custom-domains',
    postV1CustomDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/custom-domains/:name',
    deleteV1CustomDomainsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-domains/:name/verify',
    getV1CustomDomainsNameVerifyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/whatsapp/preview/webhook',
    getV1WhatsappPreviewWebhookHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/whatsapp/preview/webhook',
    postV1WhatsappPreviewWebhookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/whatsapp/start-preview',
    postV1TypebotsTypebotIdWhatsappStartPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/folders/:folderId',
    getV1FoldersFolderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/folders/:folderId',
    deleteV1FoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/folders/:folderId',
    patchV1FoldersFolderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/folders',
    getV1FoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/folders',
    postV1FoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/users/me',
    patchV1UsersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/me/api-tokens',
    getV1UsersMeApiTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/users/me/api-tokens',
    postV1UsersMeApiTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/users/me/api-tokens/:tokenId',
    deleteV1UsersMeApiTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sessions/:sessionId/continueChat',
    postV1SessionsSessionIdContinueChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/typebots/:typebotId/preview/startChat',
    postV1TypebotsTypebotIdPreviewStartChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/templates/:templateSlug/preview/startChat',
    postV1TemplatesTemplateSlugPreviewStartChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/usage',
    getV1BillingUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing/invoices',
    getV1BillingInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
