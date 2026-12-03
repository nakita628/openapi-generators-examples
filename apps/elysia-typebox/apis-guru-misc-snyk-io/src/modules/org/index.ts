import { Elysia, t } from 'elysia'
import { OrgModel } from './model'

export const org = new Elysia()
  .post('/org', ({ body }) => { throw new Error('Not implemented') }, {
    body: OrgModel.CreateANewOrganizationBody,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Create a new organization',
      operationId: 'Create a new organization',
    },
  })
  .delete('/org/:orgId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RemoveOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove organization',
      operationId: 'Remove organization',
    },
  })
  .post('/org/:orgId/audit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetOrganizationLevelAuditLogsParams,
    query: OrgModel.GetOrganizationLevelAuditLogsQuery,
    body: OrgModel.GetOrganizationLevelAuditLogsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Audit logs'],
      summary: 'Get organization level audit logs',
      operationId: 'Get organization level audit logs',
    },
  })
  .post('/org/:orgId/dependencies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllDependenciesParams,
    query: OrgModel.ListAllDependenciesQuery,
    body: OrgModel.ListAllDependenciesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Dependencies'],
      summary: 'List all dependencies',
      operationId: 'List all dependencies',
    },
  })
  .get('/org/:orgId/entitlement/:entitlementKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetAnOrganizationSEntitlementValueParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entitlements'],
      summary: "Get an organization's entitlement value",
      operationId: "Get an organization's entitlement value",
    },
  })
  .get('/org/:orgId/entitlements', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllEntitlementsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Entitlements'],
      summary: 'List all entitlements',
      operationId: 'List all entitlements',
    },
  })
  .get('/org/:orgId/integrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListParams,
    response: { 200: t.Void() },
    detail: { tags: ['Integrations'], summary: 'List', operationId: 'List' },
  })
  .post('/org/:orgId/integrations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.AddNewIntegrationParams,
    body: OrgModel.AddNewIntegrationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Add new integration',
      description: 'Add new integration for given organization.',
      operationId: 'Add new integration',
    },
  })
  .put('/org/:orgId/integrations/:integrationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateExistingIntegrationParams,
    body: OrgModel.UpdateExistingIntegrationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Update existing integration',
      description:
        "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
      operationId: 'Update existing integration',
    },
  })
  .delete('/org/:orgId/integrations/:integrationId/authentication', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteCredentialsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Delete credentials',
      description:
        'Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.',
      operationId: 'Delete credentials',
    },
  })
  .post(
    '/org/:orgId/integrations/:integrationId/authentication/provision-token',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrgModel.ProvisionNewBrokerTokenParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Integrations'],
        summary: 'Provision new broker token',
        description:
          'Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.',
        operationId: 'Provision new broker token',
      },
    },
  )
  .post('/org/:orgId/integrations/:integrationId/authentication/switch-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.SwitchBetweenBrokerTokensParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Switch between broker tokens',
      description:
        'Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.',
      operationId: 'Switch between broker tokens',
    },
  })
  .post('/org/:orgId/integrations/:integrationId/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.CloneAnIntegrationWithSettingsAndCredentialsParams,
    body: OrgModel.CloneAnIntegrationWithSettingsAndCredentialsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Clone an integration (with settings and credentials)',
      description:
        'Clone an integration, including all of its settings and credentials from one organization to another organization in the same group.\nThis API supports both brokered and non-brokered integrations.\n\nUse this API for when you want to share a Broker token between several Snyk organizations (integrations).',
      operationId: 'Clone an integration (with settings and credentials)',
    },
  })
  .post('/org/:orgId/integrations/:integrationId/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ImportTargetsParams,
    body: OrgModel.ImportTargetsBody,
    response: { 201: t.Void() },
    detail: { tags: ['Import Projects'], summary: 'Import targets', operationId: 'Import targets' },
  })
  .get('/org/:orgId/integrations/:integrationId/import/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetImportJobDetailsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Import Projects'],
      summary: 'Get import job details',
      operationId: 'Get import job details',
    },
  })
  .get('/org/:orgId/integrations/:integrationId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RetrieveParams,
    response: { 200: t.Void() },
    detail: { tags: ['Integrations'], summary: 'Retrieve', operationId: 'Retrieve' },
  })
  .put('/org/:orgId/integrations/:integrationId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateParams,
    body: OrgModel.UpdateBody,
    response: { 200: t.Void() },
    detail: { tags: ['Integrations'], summary: 'Update', operationId: 'Update' },
  })
  .get('/org/:orgId/integrations/:integrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetExistingIntegrationByTypeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Integrations'],
      summary: 'Get existing integration by type',
      operationId: 'Get existing integration by type',
    },
  })
  .post('/org/:orgId/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.InviteUsersParams,
    body: OrgModel.InviteUsersBody,
    response: { 200: t.Void() },
    detail: { tags: ['Organizations'], summary: 'Invite users', operationId: 'Invite users' },
  })
  .post('/org/:orgId/licenses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllLicensesParams,
    query: OrgModel.ListAllLicensesQuery,
    body: OrgModel.ListAllLicensesBody,
    response: { 200: t.Void() },
    detail: { tags: ['Licenses'], summary: 'List all licenses', operationId: 'List all licenses' },
  })
  .get('/org/:orgId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListMembersParams,
    query: OrgModel.ListMembersQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Organizations'], summary: 'List Members', operationId: 'List Members' },
  })
  .put('/org/:orgId/members/update/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateAMemberSRoleInTheOrganizationParams,
    body: OrgModel.UpdateAMemberSRoleInTheOrganizationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: "Update a member's role in the organization",
      operationId: "Update a member's role in the organization",
    },
  })
  .put('/org/:orgId/members/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateAMemberInTheOrganizationParams,
    body: OrgModel.UpdateAMemberInTheOrganizationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Update a member in the organization',
      operationId: 'Update a member in the organization',
    },
  })
  .delete('/org/:orgId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RemoveAMemberFromTheOrganizationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove a member from the organization',
      operationId: 'Remove a member from the organization',
    },
  })
  .get('/org/:orgId/notification-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.getOrgByOrgIdNotificationSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization notification settings',
      operationId: 'getOrgByOrgIdNotificationSettings',
    },
  })
  .put('/org/:orgId/notification-settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.SetNotificationSettingsParams,
    body: OrgModel.SetNotificationSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Set notification settings',
      operationId: 'Set notification settings',
    },
  })
  .get('/org/:orgId/project/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RetrieveASingleProjectParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Retrieve a single project',
      operationId: 'Retrieve a single project',
    },
  })
  .put('/org/:orgId/project/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateAProjectParams,
    body: OrgModel.UpdateAProjectBody,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Update a project', operationId: 'Update a project' },
  })
  .delete('/org/:orgId/project/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteAProjectParams,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Delete a project', operationId: 'Delete a project' },
  })
  .post('/org/:orgId/project/:projectId/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ActivateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Activate',
      description:
        'Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.',
      operationId: 'Activate',
    },
  })
  .post('/org/:orgId/project/:projectId/aggregated-issues', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllAggregatedIssuesParams,
    body: OrgModel.ListAllAggregatedIssuesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List all Aggregated issues',
      operationId: 'List all Aggregated issues',
    },
  })
  .post('/org/:orgId/project/:projectId/attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ApplyingAttributesParams,
    body: OrgModel.ApplyingAttributesBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Applying attributes',
      description:
        'Applies an attribute to the provided project.\nIt is possible to assign multiple values to each attribute, but you can only assign values to one of the predefined attribute categories, using the predefined options for this category.\nAssigning an attribute requires the caller to be either an Organization Administrator or a Group Administrator.\nAssigning an attribute will override any existing values that the specific attribute already has set.\nIn order to clear out an attribute value, an empty array can be set.',
      operationId: 'Applying attributes',
    },
  })
  .post('/org/:orgId/project/:projectId/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeactivateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Deactivate',
      description:
        'Deactivating a project will:\n\n- Disable pull request tests for new vulnerabilities.\n\n- Disable Fix pull request from being opened for newly disclosed vulnerabilities.\n\n- Disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off.\n\n- If the repository has no other active projects, then remove any webhooks related to the project.',
      operationId: 'Deactivate',
    },
  })
  .get('/org/:orgId/project/:projectId/dep-graph', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetProjectDependencyGraphParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Get Project dependency graph',
      operationId: 'Get Project dependency graph',
    },
  })
  .post('/org/:orgId/project/:projectId/history', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllProjectSnapshotsParams,
    query: OrgModel.ListAllProjectSnapshotsQuery,
    body: OrgModel.ListAllProjectSnapshotsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List all project snapshots',
      operationId: 'List all project snapshots',
    },
  })
  .post(
    '/org/:orgId/project/:projectId/history/:snapshotId/aggregated-issues',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrgModel.ListAllProjectSnapshotAggregatedIssuesParams,
      body: OrgModel.ListAllProjectSnapshotAggregatedIssuesBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'List all project snapshot aggregated issues',
        operationId: 'List all project snapshot aggregated issues',
      },
    },
  )
  .get(
    '/org/:orgId/project/:projectId/history/:snapshotId/issue/:issueId/paths',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: OrgModel.ListAllProjectSnapshotIssuePathsParams,
      query: OrgModel.ListAllProjectSnapshotIssuePathsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Projects'],
        summary: 'List all project snapshot issue paths',
        operationId: 'List all project snapshot issue paths',
      },
    },
  )
  .get('/org/:orgId/project/:projectId/ignore/:issueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RetrieveIgnoreParams,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Retrieve ignore', operationId: 'Retrieve ignore' },
  })
  .put('/org/:orgId/project/:projectId/ignore/:issueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ReplaceIgnoresParams,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Replace ignores', operationId: 'Replace ignores' },
  })
  .post('/org/:orgId/project/:projectId/ignore/:issueId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.AddIgnoreParams,
    body: OrgModel.AddIgnoreBody,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Add ignore', operationId: 'Add ignore' },
  })
  .delete('/org/:orgId/project/:projectId/ignore/:issueId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteIgnoresParams,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Delete ignores', operationId: 'Delete ignores' },
  })
  .get('/org/:orgId/project/:projectId/ignores', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllIgnoresParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List all ignores',
      description:
        'Temporary ignores include an `expires` attribute, while permanent ignores do not.',
      operationId: 'List all ignores',
    },
  })
  .post('/org/:orgId/project/:projectId/issue/:issueId/jira-issue', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.CreateJiraIssueParams,
    body: OrgModel.CreateJiraIssueBody,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'Create jira issue', operationId: 'Create jira issue' },
  })
  .get('/org/:orgId/project/:projectId/issue/:issueId/paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllProjectIssuePathsParams,
    query: OrgModel.ListAllProjectIssuePathsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List all project issue paths',
      operationId: 'List all project issue paths',
    },
  })
  .get('/org/:orgId/project/:projectId/jira-issues', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllJiraIssuesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List all jira issues',
      operationId: 'List all jira issues',
    },
  })
  .put('/org/:orgId/project/:projectId/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.MoveProjectToADifferentOrganizationParams,
    body: OrgModel.MoveProjectToADifferentOrganizationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Move project to a different organization',
      description:
        'Note: when moving a project to a new organization, the historical data used for reporting does not move with it.',
      operationId: 'Move project to a different organization',
    },
  })
  .get('/org/:orgId/project/:projectId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListProjectSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'List project settings',
      operationId: 'List project settings',
    },
  })
  .put('/org/:orgId/project/:projectId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateProjectSettingsParams,
    body: OrgModel.UpdateProjectSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Update project settings',
      operationId: 'Update project settings',
    },
  })
  .delete('/org/:orgId/project/:projectId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteProjectSettingsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project settings',
      description:
        'Deleting project settings will set the project to inherit default settings from its integration.',
      operationId: 'Delete project settings',
    },
  })
  .post('/org/:orgId/project/:projectId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.AddATagToAProjectParams,
    body: OrgModel.AddATagToAProjectBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Add a tag to a project',
      description: '​',
      operationId: 'Add a tag to a project',
    },
  })
  .post('/org/:orgId/project/:projectId/tags/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RemoveATagFromAProjectParams,
    body: OrgModel.RemoveATagFromAProjectBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Remove a tag from a project',
      operationId: 'Remove a tag from a project',
    },
  })
  .post('/org/:orgId/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListAllProjectsParams,
    body: OrgModel.ListAllProjectsBody,
    response: { 200: t.Void() },
    detail: { tags: ['Projects'], summary: 'List all projects', operationId: 'List all projects' },
  })
  .get('/org/:orgId/provision', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListPendingUserProvisionsParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'List pending user provisions',
      operationId: 'List pending user provisions',
    },
  })
  .post('/org/:orgId/provision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ProvisionAUserToTheOrganizationParams,
    body: OrgModel.ProvisionAUserToTheOrganizationBody,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Provision a user to the organization',
      operationId: 'Provision a user to the organization',
    },
  })
  .delete('/org/:orgId/provision', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeletePendingUserProvisionParams,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete pending user provision',
      operationId: 'Delete pending user provision',
    },
  })
  .get('/org/:orgId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ViewOrganizationSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'View organization settings',
      operationId: 'View organization settings',
    },
  })
  .put('/org/:orgId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.UpdateOrganizationSettingsParams,
    body: OrgModel.UpdateOrganizationSettingsBody,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Update organization settings',
      description: 'Settings that are not provided will not be modified.',
      operationId: 'Update organization settings',
    },
  })
  .get('/org/:orgId/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.ListWebhooksParams,
    response: { 200: t.Void() },
    detail: { tags: ['Webhooks'], summary: 'List webhooks', operationId: 'List webhooks' },
  })
  .post('/org/:orgId/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.CreateAWebhookParams,
    body: OrgModel.CreateAWebhookBody,
    response: { 200: t.Void() },
    detail: { tags: ['Webhooks'], summary: 'Create a webhook', operationId: 'Create a webhook' },
  })
  .get('/org/:orgId/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.RetrieveAWebhookParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a webhook',
      operationId: 'Retrieve a webhook',
    },
  })
  .delete('/org/:orgId/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteAWebhookParams,
    response: { 200: t.Void() },
    detail: { tags: ['Webhooks'], summary: 'Delete a webhook', operationId: 'Delete a webhook' },
  })
  .post('/org/:orgId/webhooks/:webhookId/ping', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.PingAWebhookParams,
    response: { 200: t.Void() },
    detail: { tags: ['Webhooks'], summary: 'Ping a webhook', operationId: 'Ping a webhook' },
  })
