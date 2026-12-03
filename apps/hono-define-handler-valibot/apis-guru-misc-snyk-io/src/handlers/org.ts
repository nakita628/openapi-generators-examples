import { Hono } from 'hono'
import {
  postOrgHandler,
  deleteOrgOrgIdHandler,
  postOrgOrgIdAuditHandler,
  postOrgOrgIdDependenciesHandler,
  getOrgOrgIdEntitlementEntitlementKeyHandler,
  getOrgOrgIdEntitlementsHandler,
  getOrgOrgIdIntegrationsHandler,
  postOrgOrgIdIntegrationsHandler,
  putOrgOrgIdIntegrationsIntegrationIdHandler,
  deleteOrgOrgIdIntegrationsIntegrationIdAuthenticationHandler,
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenHandler,
  postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenHandler,
  postOrgOrgIdIntegrationsIntegrationIdCloneHandler,
  postOrgOrgIdIntegrationsIntegrationIdImportHandler,
  getOrgOrgIdIntegrationsIntegrationIdImportJobIdHandler,
  getOrgOrgIdIntegrationsIntegrationIdSettingsHandler,
  putOrgOrgIdIntegrationsIntegrationIdSettingsHandler,
  getOrgOrgIdIntegrationsTypeHandler,
  postOrgOrgIdInviteHandler,
  postOrgOrgIdLicensesHandler,
  getOrgOrgIdMembersHandler,
  putOrgOrgIdMembersUpdateUserIdHandler,
  putOrgOrgIdMembersUserIdHandler,
  deleteOrgOrgIdMembersUserIdHandler,
  getOrgOrgIdNotificationSettingsHandler,
  putOrgOrgIdNotificationSettingsHandler,
  getOrgOrgIdProjectProjectIdHandler,
  putOrgOrgIdProjectProjectIdHandler,
  deleteOrgOrgIdProjectProjectIdHandler,
  postOrgOrgIdProjectProjectIdActivateHandler,
  postOrgOrgIdProjectProjectIdAggregatedIssuesHandler,
  postOrgOrgIdProjectProjectIdAttributesHandler,
  postOrgOrgIdProjectProjectIdDeactivateHandler,
  getOrgOrgIdProjectProjectIdDepGraphHandler,
  postOrgOrgIdProjectProjectIdHistoryHandler,
  postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesHandler,
  getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsHandler,
  getOrgOrgIdProjectProjectIdIgnoreIssueIdHandler,
  putOrgOrgIdProjectProjectIdIgnoreIssueIdHandler,
  postOrgOrgIdProjectProjectIdIgnoreIssueIdHandler,
  deleteOrgOrgIdProjectProjectIdIgnoreIssueIdHandler,
  getOrgOrgIdProjectProjectIdIgnoresHandler,
  postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueHandler,
  getOrgOrgIdProjectProjectIdIssueIssueIdPathsHandler,
  getOrgOrgIdProjectProjectIdJiraIssuesHandler,
  putOrgOrgIdProjectProjectIdMoveHandler,
  getOrgOrgIdProjectProjectIdSettingsHandler,
  putOrgOrgIdProjectProjectIdSettingsHandler,
  deleteOrgOrgIdProjectProjectIdSettingsHandler,
  postOrgOrgIdProjectProjectIdTagsHandler,
  postOrgOrgIdProjectProjectIdTagsRemoveHandler,
  postOrgOrgIdProjectsHandler,
  getOrgOrgIdProvisionHandler,
  postOrgOrgIdProvisionHandler,
  deleteOrgOrgIdProvisionHandler,
  getOrgOrgIdSettingsHandler,
  putOrgOrgIdSettingsHandler,
  getOrgOrgIdWebhooksHandler,
  postOrgOrgIdWebhooksHandler,
  getOrgOrgIdWebhooksWebhookIdHandler,
  deleteOrgOrgIdWebhooksWebhookIdHandler,
  postOrgOrgIdWebhooksWebhookIdPingHandler,
} from '../routes'

export const orgHandler = new Hono()
  .post(
    '/org',
    postOrgHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId',
    deleteOrgOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/audit',
    postOrgOrgIdAuditHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/dependencies',
    postOrgOrgIdDependenciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/entitlement/:entitlementKey',
    getOrgOrgIdEntitlementEntitlementKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/entitlements',
    getOrgOrgIdEntitlementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/integrations',
    getOrgOrgIdIntegrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/integrations',
    postOrgOrgIdIntegrationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/integrations/:integrationId',
    putOrgOrgIdIntegrationsIntegrationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/integrations/:integrationId/authentication',
    deleteOrgOrgIdIntegrationsIntegrationIdAuthenticationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    postOrgOrgIdIntegrationsIntegrationIdAuthenticationProvisionTokenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/switch-token',
    postOrgOrgIdIntegrationsIntegrationIdAuthenticationSwitchTokenHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/org/:orgId/integrations/:integrationId/clone',
    postOrgOrgIdIntegrationsIntegrationIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/integrations/:integrationId/import',
    postOrgOrgIdIntegrationsIntegrationIdImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/integrations/:integrationId/import/:jobId',
    getOrgOrgIdIntegrationsIntegrationIdImportJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/integrations/:integrationId/settings',
    getOrgOrgIdIntegrationsIntegrationIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/integrations/:integrationId/settings',
    putOrgOrgIdIntegrationsIntegrationIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/integrations/:type',
    getOrgOrgIdIntegrationsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/invite',
    postOrgOrgIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/licenses',
    postOrgOrgIdLicensesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/members',
    getOrgOrgIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/members/update/:userId',
    putOrgOrgIdMembersUpdateUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/members/:userId',
    putOrgOrgIdMembersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/members/:userId',
    deleteOrgOrgIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/notification-settings',
    getOrgOrgIdNotificationSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/notification-settings',
    putOrgOrgIdNotificationSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId',
    getOrgOrgIdProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/project/:projectId',
    putOrgOrgIdProjectProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/project/:projectId',
    deleteOrgOrgIdProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/activate',
    postOrgOrgIdProjectProjectIdActivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/aggregated-issues',
    postOrgOrgIdProjectProjectIdAggregatedIssuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/attributes',
    postOrgOrgIdProjectProjectIdAttributesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/deactivate',
    postOrgOrgIdProjectProjectIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId/dep-graph',
    getOrgOrgIdProjectProjectIdDepGraphHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/history',
    postOrgOrgIdProjectProjectIdHistoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/history/:snapshotId/aggregated-issues',
    postOrgOrgIdProjectProjectIdHistorySnapshotIdAggregatedIssuesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/org/:orgId/project/:projectId/history/:snapshotId/issue/:issueId/paths',
    getOrgOrgIdProjectProjectIdHistorySnapshotIdIssueIssueIdPathsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    getOrgOrgIdProjectProjectIdIgnoreIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    putOrgOrgIdProjectProjectIdIgnoreIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    postOrgOrgIdProjectProjectIdIgnoreIssueIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/project/:projectId/ignore/:issueId',
    deleteOrgOrgIdProjectProjectIdIgnoreIssueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId/ignores',
    getOrgOrgIdProjectProjectIdIgnoresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/issue/:issueId/jira-issue',
    postOrgOrgIdProjectProjectIdIssueIssueIdJiraIssueHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId/issue/:issueId/paths',
    getOrgOrgIdProjectProjectIdIssueIssueIdPathsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId/jira-issues',
    getOrgOrgIdProjectProjectIdJiraIssuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/project/:projectId/move',
    putOrgOrgIdProjectProjectIdMoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/project/:projectId/settings',
    getOrgOrgIdProjectProjectIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/project/:projectId/settings',
    putOrgOrgIdProjectProjectIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/project/:projectId/settings',
    deleteOrgOrgIdProjectProjectIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/tags',
    postOrgOrgIdProjectProjectIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/project/:projectId/tags/remove',
    postOrgOrgIdProjectProjectIdTagsRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/projects',
    postOrgOrgIdProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/provision',
    getOrgOrgIdProvisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/provision',
    postOrgOrgIdProvisionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/provision',
    deleteOrgOrgIdProvisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/settings',
    getOrgOrgIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/org/:orgId/settings',
    putOrgOrgIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/webhooks',
    getOrgOrgIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/webhooks',
    postOrgOrgIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/org/:orgId/webhooks/:webhookId',
    getOrgOrgIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/org/:orgId/webhooks/:webhookId',
    deleteOrgOrgIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/org/:orgId/webhooks/:webhookId/ping',
    postOrgOrgIdWebhooksWebhookIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
