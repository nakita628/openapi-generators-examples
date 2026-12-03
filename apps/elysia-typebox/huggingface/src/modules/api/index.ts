import { Elysia } from 'elysia'
import { RepoIdSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ RepoId: RepoIdSchema })
  .get('/api/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiNotificationsQuery,
    response: { 200: ApiModel.getApiNotificationsResponse200 },
    detail: {
      tags: ['notifications'],
      summary: 'List notifications',
      description: 'List notifications for the user',
      operationId: 'getApiNotifications',
    },
  })
  .delete('/api/notifications', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiNotificationsQuery,
    body: ApiModel.deleteApiNotificationsBody,
    detail: {
      tags: ['notifications'],
      summary: 'Delete notifications',
      description:
        'Delete notifications, either by specifying discussionIds or by applying to all notifications with search parameters',
      operationId: 'deleteApiNotifications',
    },
  })
  .post('/api/notifications/mark-as-read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiNotificationsMarkAsReadQuery,
    body: ApiModel.postApiNotificationsMarkAsReadBody,
    detail: {
      tags: ['notifications'],
      summary: 'Change read status',
      description:
        'Mark discussions as read or unread. If `applyToAll` is true, all notifications for the user matching the search parameters will be marked as read or unread.',
      operationId: 'postApiNotificationsMarkAsRead',
    },
  })
  .post('/api/credentials/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCredentialsRevokeBody,
    detail: {
      tags: ['tokens'],
      summary: 'Revoke leaked tokens',
      description:
        'Publicly invalidate leaked Hugging Face access tokens, OAuth access or refresh tokens, or S3 credentials. Possession of the raw token value, or of the S3 access key ID and secret, is the only proof required: no authentication is needed, and no rights over the owning account or org are necessary. Each raw token is fully invalidated. A leaked S3 credential is deleted and its paired token invalidated. The owning user is notified by email. Always returns 202, whether or not any of the provided tokens existed, so the response cannot be used to probe token validity.',
      operationId: 'postApiCredentialsRevoke',
    },
  })
  .get('/api/settings/mcp', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsMcpResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get MCP settings',
      description: 'Get the enabled experimental MCP features and Space tools for the current user',
      operationId: 'getApiSettingsMcp',
    },
  })
  .put('/api/settings/mcp', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiSettingsMcpBody,
    response: { 200: ApiModel.putApiSettingsMcpResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update MCP settings',
      description:
        'Update the enabled experimental MCP features or Space tools for the current user',
      operationId: 'putApiSettingsMcp',
    },
  })
  .patch('/api/settings/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.patchApiSettingsNotificationsBody,
    detail: {
      tags: ['notifications'],
      summary: 'Update notification settings',
      description: 'Update notification settings for the user',
      operationId: 'patchApiSettingsNotifications',
    },
  })
  .patch('/api/settings/watch', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.patchApiSettingsWatchBody,
    detail: {
      tags: ['notifications'],
      summary: 'Update watch settings',
      description:
        'Update watch settings for the user. Get notified when discussions happen on your watched items.',
      operationId: 'patchApiSettingsWatch',
    },
  })
  .get('/api/settings/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsWebhooksResponse200 },
    detail: { tags: ['webhooks'], summary: 'List webhooks', operationId: 'getApiSettingsWebhooks' },
  })
  .post('/api/settings/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSettingsWebhooksBody,
    response: { 200: ApiModel.postApiSettingsWebhooksResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Create webhook',
      operationId: 'postApiSettingsWebhooks',
    },
  })
  .get('/api/settings/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSettingsWebhooksByWebhookIdParams,
    response: { 200: ApiModel.getApiSettingsWebhooksByWebhookIdResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Get webhook',
      operationId: 'getApiSettingsWebhooksByWebhookId',
    },
  })
  .post('/api/settings/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSettingsWebhooksByWebhookIdParams,
    body: ApiModel.postApiSettingsWebhooksByWebhookIdBody,
    response: { 200: ApiModel.postApiSettingsWebhooksByWebhookIdResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Update webhook',
      operationId: 'postApiSettingsWebhooksByWebhookId',
    },
  })
  .delete('/api/settings/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSettingsWebhooksByWebhookIdParams,
    response: { 200: ApiModel.deleteApiSettingsWebhooksByWebhookIdResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Delete webhook',
      operationId: 'deleteApiSettingsWebhooksByWebhookId',
    },
  })
  .post('/api/settings/webhooks/:webhookId/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSettingsWebhooksByWebhookIdByActionParams,
    response: { 200: ApiModel.postApiSettingsWebhooksByWebhookIdByActionResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Enable/disable webhook',
      operationId: 'postApiSettingsWebhooksByWebhookIdByAction',
    },
  })
  .post('/api/settings/webhooks/:webhookId/replay/:logId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSettingsWebhooksByWebhookIdReplayByLogIdParams,
    response: { 200: ApiModel.postApiSettingsWebhooksByWebhookIdReplayByLogIdResponse200 },
    detail: {
      tags: ['webhooks'],
      summary: 'Replay webhook log',
      operationId: 'postApiSettingsWebhooksByWebhookIdReplayByLogId',
    },
  })
  .post('/api/settings/papers/claim', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSettingsPapersClaimBody,
    response: { 200: ApiModel.postApiSettingsPapersClaimResponse200 },
    detail: {
      tags: ['papers'],
      summary: 'Claim paper authorship',
      operationId: 'postApiSettingsPapersClaim',
    },
  })
  .post('/api/settings/inference-providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSettingsInferenceProvidersBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Reorder inference providers',
      operationId: 'postApiSettingsInferenceProviders',
    },
  })
  .post('/api/settings/inference-providers/api-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSettingsInferenceProvidersApiKeyBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Set provider key',
      operationId: 'postApiSettingsInferenceProvidersApiKey',
    },
  })
  .put('/api/settings/inference-providers/default-billing-entity', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiSettingsInferenceProvidersDefaultBillingEntityBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Default billing entity',
      operationId: 'putApiSettingsInferenceProvidersDefaultBillingEntity',
    },
  })
  .put('/api/settings/inference-providers/usage-limits', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiSettingsInferenceProvidersUsageLimitsBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Set spending limit',
      operationId: 'putApiSettingsInferenceProvidersUsageLimits',
    },
  })
  .get('/api/settings/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsRepositoriesQuery,
    response: { 200: ApiModel.getApiSettingsRepositoriesResponse200 },
    detail: {
      tags: ['users'],
      summary: 'List user repositories',
      operationId: 'getApiSettingsRepositories',
    },
  })
  .get('/api/organizations/:name/settings/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameSettingsTokensParams,
    query: ApiModel.getApiOrganizationsByNameSettingsTokensQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameSettingsTokensResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Member access tokens',
      description: "List the access tokens of the organization's members. Team or Enterprise only.",
      operationId: 'getApiOrganizationsByNameSettingsTokens',
    },
  })
  .post('/api/organizations/:name/settings/tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameSettingsTokensParams,
    body: ApiModel.postApiOrganizationsByNameSettingsTokensBody,
    response: { 200: ApiModel.postApiOrganizationsByNameSettingsTokensResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Update token policy',
      description:
        'Set whether members must use fine-grained tokens, whether those tokens need admin approval, and whether tokens must be scoped to specific repositories. Omitted `requiresApproval` and `requiresRepoScope` keep their current value. Both are stored as false when `enforceFineGrained` is false. Enabling approval marks existing fine-grained tokens that can access the org as pending.',
      operationId: 'postApiOrganizationsByNameSettingsTokens',
    },
  })
  .post('/api/organizations/:name/settings/tokens/:tokenId/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameSettingsTokensByTokenIdApproveParams,
    detail: {
      tags: ['orgs'],
      summary: 'Approve member token',
      description:
        "Approve a member token's access to the organization. The token must have a pending or denied authorization request. The token id is the one displayed in the org token settings page or through the tokens listing API endpoint.",
      operationId: 'postApiOrganizationsByNameSettingsTokensByTokenIdApprove',
    },
  })
  .post('/api/organizations/:name/settings/tokens/:tokenId/deny', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameSettingsTokensByTokenIdDenyParams,
    detail: {
      tags: ['orgs'],
      summary: 'Deny member token',
      description:
        "Deny a member token's access to the organization. The token must have a pending or approved authorization request. The token id is the one displayed in the org token settings page or through the tokens listing API endpoint.",
      operationId: 'postApiOrganizationsByNameSettingsTokensByTokenIdDeny',
    },
  })
  .post('/api/organizations/:name/settings/tokens/:tokenId/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameSettingsTokensByTokenIdRevokeParams,
    detail: {
      tags: ['orgs'],
      summary: 'Revoke member token',
      description:
        "An org admin can revoke a token's access to the org. The token itself isn't deleted, it still works outside the org. The token id is the one displayed in the org token settings page or through the tokens listing API endpoint.",
      operationId: 'postApiOrganizationsByNameSettingsTokensByTokenIdRevoke',
    },
  })
  .get('/api/organizations/:name/settings/repositories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameSettingsRepositoriesParams,
    query: ApiModel.getApiOrganizationsByNameSettingsRepositoriesQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameSettingsRepositoriesResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'List organization repositories',
      operationId: 'getApiOrganizationsByNameSettingsRepositories',
    },
  })
  .put('/api/organizations/:name/settings/sso/credentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameSettingsSsoCredentialsParams,
    body: ApiModel.putApiOrganizationsByNameSettingsSsoCredentialsBody,
    response: { 200: ApiModel.putApiOrganizationsByNameSettingsSsoCredentialsResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Rotate SSO credentials',
      description:
        "Update SSO credentials of the organization's SSO configuration. SSO stays enabled and does not need to be re-tested, so rotation causes no downtime. Requires a paid plan.",
      operationId: 'putApiOrganizationsByNameSettingsSsoCredentials',
    },
  })
  .get('/api/organizations/:name/audit-log/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameAuditLogExportParams,
    query: ApiModel.getApiOrganizationsByNameAuditLogExportQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameAuditLogExportResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Export audit log',
      description:
        'Export the audit log events in JSON format for a Team or Enterprise organization. The export is limited to the last 100,000 events.',
      operationId: 'getApiOrganizationsByNameAuditLogExport',
    },
  })
  .get('/api/organizations/:name/resource-groups/:resourceGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameResourceGroupsByResourceGroupIdParams,
    response: { 200: ApiModel.getApiOrganizationsByNameResourceGroupsByResourceGroupIdResponse200 },
    detail: {
      tags: ['resource-groups'],
      summary: 'Get resource group',
      description:
        'Retrieve a single resource group by id.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'getApiOrganizationsByNameResourceGroupsByResourceGroupId',
    },
  })
  .delete('/api/organizations/:name/resource-groups/:resourceGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdParams,
    response: {
      200: ApiModel.deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdResponse200,
    },
    detail: {
      tags: ['resource-groups'],
      summary: 'Delete resource group',
      description:
        'Delete a resource group from the organization.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'deleteApiOrganizationsByNameResourceGroupsByResourceGroupId',
    },
  })
  .patch('/api/organizations/:name/resource-groups/:resourceGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdParams,
    body: ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdBody,
    response: {
      200: ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdResponse200,
    },
    detail: {
      tags: ['resource-groups'],
      summary: 'Update resource group',
      description:
        "Update the name, description and/or monthly spend limits (in cents, `null` to remove) of a resource group.\n\n`spendLimits.total` caps the group's combined spend across every product; the per-product limits cap each product on top of it.\n\nRequires the org to have a Team plan or higher.",
      operationId: 'patchApiOrganizationsByNameResourceGroupsByResourceGroupId',
    },
  })
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/settings',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdSettingsParams,
      body: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdSettingsBody,
      response: {
        200: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdSettingsResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Configure auto-join',
        description:
          'Configure the auto-join settings of a resource group.\n\nRequires the org to have a Team plan or higher.',
        operationId: 'postApiOrganizationsByNameResourceGroupsByResourceGroupIdSettings',
      },
    },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersParams,
      body: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersBody,
      response: {
        200: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Add users',
        description:
          'Add one or more organization members to a resource group.\n\nUse the `inherit` role to give a member the same role they have in the organization, following it when it changes.\n\nRequires the org to have a Team plan or higher.',
        operationId: 'postApiOrganizationsByNameResourceGroupsByResourceGroupIdUsers',
      },
    },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invite',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdInviteParams,
      body: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdInviteBody,
      response: {
        200: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdInviteResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Invite external user',
        description:
          "Invite a user who is not yet an organization member into a resource group. On accepting, they only get access to that resource group, with the requested read or write role.\n\nRequires external invites to be enabled in the organization's resource group settings, unless the caller is an organization admin.",
        operationId: 'postApiOrganizationsByNameResourceGroupsByResourceGroupIdInvite',
      },
    },
  )
  .get(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitations',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationsParams,
      response: {
        200: ApiModel.getApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationsResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'List pending invitations',
        operationId: 'getApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitations',
      },
    },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationByIdParams,
      detail: {
        tags: ['resource-groups'],
        summary: 'Revoke invitation',
        operationId: 'deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationById',
      },
    },
  )
  .post(
    '/api/organizations/:name/resource-groups/:resourceGroupId/invitation/:id/resend',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationByIdResendParams,
      response: {
        200: ApiModel.postApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationByIdResendResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Resend invitation',
        operationId:
          'postApiOrganizationsByNameResourceGroupsByResourceGroupIdInvitationByIdResend',
      },
    },
  )
  .delete(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsernameParams,
      response: {
        200: ApiModel.deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsernameResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Remove user',
        description:
          'Remove a user from a resource group, revoking the access granted through it.\n\nRequires the org to have a Team plan or higher.',
        operationId: 'deleteApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsername',
      },
    },
  )
  .patch(
    '/api/organizations/:name/resource-groups/:resourceGroupId/users/:username',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsernameParams,
      body: ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsernameBody,
      response: {
        200: ApiModel.patchApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsernameResponse200,
      },
      detail: {
        tags: ['resource-groups'],
        summary: 'Change user role',
        description:
          "Change the role of a user in a resource group. In a SCIM-managed resource group, pass `resetToScimRole` to undo a manual role change and restore the role mapped from the user's SCIM groups.\n\nUse the `inherit` role to give the member the same role they have in the organization, following it when it changes.\n\nRequires the org to have a Team plan or higher.",
        operationId: 'patchApiOrganizationsByNameResourceGroupsByResourceGroupIdUsersByUsername',
      },
    },
  )
  .get('/api/organizations/:name/resource-groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameResourceGroupsParams,
    response: { 200: ApiModel.getApiOrganizationsByNameResourceGroupsResponse200 },
    detail: {
      tags: ['resource-groups'],
      summary: 'Get resource groups',
      description:
        'Retrieve accessible resource groups. Get all resource groups the user has access to.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'getApiOrganizationsByNameResourceGroups',
    },
  })
  .post('/api/organizations/:name/resource-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameResourceGroupsParams,
    body: ApiModel.postApiOrganizationsByNameResourceGroupsBody,
    response: { 200: ApiModel.postApiOrganizationsByNameResourceGroupsResponse200 },
    detail: {
      tags: ['resource-groups'],
      summary: 'Create resource group',
      description:
        'Create a new resource group in the organization.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'postApiOrganizationsByNameResourceGroups',
    },
  })
  .get('/api/organizations/:name/resource-groups/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameResourceGroupsSettingsParams,
    response: { 200: ApiModel.getApiOrganizationsByNameResourceGroupsSettingsResponse200 },
    detail: {
      tags: ['resource-groups'],
      summary: 'Get resource group settings',
      description:
        'Retrieve the org-wide resource group settings: who may create resource groups, and whether resource group admins may invite users from outside the org.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'getApiOrganizationsByNameResourceGroupsSettings',
    },
  })
  .post('/api/organizations/:name/resource-groups/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameResourceGroupsSettingsParams,
    body: ApiModel.postApiOrganizationsByNameResourceGroupsSettingsBody,
    response: { 200: ApiModel.postApiOrganizationsByNameResourceGroupsSettingsResponse200 },
    detail: {
      tags: ['resource-groups'],
      summary: 'Update resource group settings',
      description:
        'Update the org-wide resource group settings. Omitted fields are left unchanged.\n\nEnabling `allowExternalInvites` lets resource group admins add members to the org, consuming billable seats.\n\nRequires the org to have a Team plan or higher.',
      operationId: 'postApiOrganizationsByNameResourceGroupsSettings',
    },
  })
  .get('/api/organizations/:name/settings/network-security', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameSettingsNetworkSecurityParams,
    response: { 200: ApiModel.getApiOrganizationsByNameSettingsNetworkSecurityResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Network security settings',
      description: 'Get the network security settings for an organization.',
      operationId: 'getApiOrganizationsByNameSettingsNetworkSecurity',
    },
  })
  .patch('/api/organizations/:name/settings/network-security', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiOrganizationsByNameSettingsNetworkSecurityParams,
    body: ApiModel.patchApiOrganizationsByNameSettingsNetworkSecurityBody,
    response: { 200: ApiModel.patchApiOrganizationsByNameSettingsNetworkSecurityResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Update network security',
      description: 'Update the network security settings for an organization.',
      operationId: 'patchApiOrganizationsByNameSettingsNetworkSecurity',
    },
  })
  .get('/api/organizations/:name/service-accounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameServiceAccountsParams,
    response: { 200: ApiModel.getApiOrganizationsByNameServiceAccountsResponse200 },
    detail: {
      tags: ['service-accounts'],
      summary: 'List service accounts',
      description: 'List all service accounts for the organization.',
      operationId: 'getApiOrganizationsByNameServiceAccounts',
    },
  })
  .post('/api/organizations/:name/service-accounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameServiceAccountsParams,
    body: ApiModel.postApiOrganizationsByNameServiceAccountsBody,
    response: { 201: ApiModel.postApiOrganizationsByNameServiceAccountsResponse201 },
    detail: {
      tags: ['service-accounts'],
      summary: 'Create service account',
      description: 'Create a new service account for the organization.',
      operationId: 'postApiOrganizationsByNameServiceAccounts',
    },
  })
  .get('/api/organizations/:name/service-accounts/:serviceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameServiceAccountsByServiceAccountIdParams,
    response: {
      200: ApiModel.getApiOrganizationsByNameServiceAccountsByServiceAccountIdResponse200,
    },
    detail: {
      tags: ['service-accounts'],
      summary: 'Get service account',
      description:
        'Retrieve a single service account and its access token metadata. Token secrets are never returned.',
      operationId: 'getApiOrganizationsByNameServiceAccountsByServiceAccountId',
    },
  })
  .delete('/api/organizations/:name/service-accounts/:serviceAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdParams,
    response: {
      204: ApiModel.deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdResponse204,
    },
    detail: {
      tags: ['service-accounts'],
      summary: 'Delete service account',
      description: 'Delete a service account and all its tokens. This action cannot be undone.',
      operationId: 'deleteApiOrganizationsByNameServiceAccountsByServiceAccountId',
    },
  })
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensParams,
      body: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensBody,
      response: {
        201: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensResponse201,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Create service-account token',
        description:
          'Create a new access token for a service account. Store the token securely - it cannot be retrieved later.',
        operationId: 'postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokens',
      },
    },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdParams,
      response: {
        204: ApiModel.deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdResponse204,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Delete service-account token',
        description: 'Delete an access token from a service account. This action cannot be undone.',
        operationId: 'deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenId',
      },
    },
  )
  .patch(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.patchApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdParams,
      body: ApiModel.patchApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdBody,
      response: {
        200: ApiModel.patchApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdResponse200,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Update service-account token',
        description: 'Update the name and/or permissions of an existing service account token.',
        operationId: 'patchApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenId',
      },
    },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/tokens/:tokenId/rotate',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdRotateParams,
      response: {
        200: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdRotateResponse200,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Rotate service-account token',
        description:
          'Invalidate an existing token and generate a new one with the same permissions. The old token will stop working immediately.',
        operationId:
          'postApiOrganizationsByNameServiceAccountsByServiceAccountIdTokensByTokenIdRotate',
      },
    },
  )
  .get(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.getApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersParams,
      response: {
        200: ApiModel.getApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersResponse200,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Trusted publishers',
        description:
          'List the [trusted publishers](https://huggingface.co/docs/hub/trusted-publishers) of a service account.',
        operationId: 'getApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishers',
      },
    },
  )
  .post(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersParams,
      body: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersBody,
      response: {
        200: ApiModel.postApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersResponse200,
      },
      detail: {
        tags: ['service-accounts'],
        summary: 'Trusted publisher',
        description:
          'Let OIDC tokens matching the issuer and claims exchange for a short-lived token of the service account, with `resource` set to the service account name.',
        operationId: 'postApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishers',
      },
    },
  )
  .delete(
    '/api/organizations/:name/service-accounts/:serviceAccountId/trusted-publishers/:publisherId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersByPublisherIdParams,
      detail: {
        tags: ['service-accounts'],
        summary: 'Trusted publisher',
        operationId:
          'deleteApiOrganizationsByNameServiceAccountsByServiceAccountIdTrustedPublishersByPublisherId',
      },
    },
  )
  .get('/api/organizations/:name/avatar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameAvatarParams,
    query: ApiModel.getApiOrganizationsByNameAvatarQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameAvatarResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Get avatar',
      description:
        'Retrieve organization avatar. This endpoint returns a JSON with the avatar URL for the organization.\n\nIf called with the `Sec-Fetch-Dest: image` header, it instead redirects to the avatar URL',
      operationId: 'getApiOrganizationsByNameAvatar',
    },
  })
  .get('/api/organizations/:name/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameMembersParams,
    query: ApiModel.getApiOrganizationsByNameMembersQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameMembersResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Get organization members',
      description:
        'Get a list of members for the organization with optional search and pagination.',
      operationId: 'getApiOrganizationsByNameMembers',
    },
  })
  .put('/api/organizations/:name/members/:username/role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameMembersByUsernameRoleParams,
    body: ApiModel.putApiOrganizationsByNameMembersByUsernameRoleBody,
    detail: {
      tags: ['orgs'],
      summary: 'Change member role',
      description: 'Change the role of a member in the organization. Need a paid plan.',
      operationId: 'putApiOrganizationsByNameMembersByUsernameRole',
    },
  })
  .put('/api/organizations/:name/members/:username/account-type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameMembersByUsernameAccountTypeParams,
    body: ApiModel.putApiOrganizationsByNameMembersByUsernameAccountTypeBody,
    detail: {
      tags: ['orgs'],
      summary: 'Change account type',
      description:
        "Convert a member into an external collaborator, who isn't required to sign in with SSO, or back into a member. Need a paid plan. Doesn't affect the role, which must be changed separately.",
      operationId: 'putApiOrganizationsByNameMembersByUsernameAccountType',
    },
  })
  .get('/api/organizations/:name/scim/v2/ServiceProviderConfig', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2ServiceProviderConfigParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2ServiceProviderConfigResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM Configuration',
      description:
        "Returns the SCIM 2.0 Service Provider configuration, describing the server's capabilities and supported authentication schemes.",
      operationId: 'getApiOrganizationsByNameScimV2ServiceProviderConfig',
    },
  })
  .get('/api/organizations/:name/scim/v2/ResourceTypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2ResourceTypesParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2ResourceTypesResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'SCIM resource types',
      description:
        'Returns the list of SCIM 2.0 resource types supported by this server (User and Group).',
      operationId: 'getApiOrganizationsByNameScimV2ResourceTypes',
    },
  })
  .get('/api/organizations/:name/scim/v2/Schemas', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2SchemasParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2SchemasResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM Schemas',
      description: 'Returns the SCIM 2.0 schema definitions for User and Group resources.',
      operationId: 'getApiOrganizationsByNameScimV2Schemas',
    },
  })
  .get('/api/organizations/:name/scim/v2/Schemas/:schemaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2SchemasBySchemaIdParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2SchemasBySchemaIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM schema',
      description: 'Returns a single SCIM 2.0 schema definition by its schema URI.',
      operationId: 'getApiOrganizationsByNameScimV2SchemasBySchemaId',
    },
  })
  .get('/api/organizations/:name/scim/v2/Users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2UsersParams,
    query: ApiModel.getApiOrganizationsByNameScimV2UsersQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2UsersResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'List SCIM users',
      description:
        'Retrieves a paginated list of all organization members who have been set up, including disabled users. If you provide the filter parameter, the resources for all matching members are returned.',
      operationId: 'getApiOrganizationsByNameScimV2Users',
    },
  })
  .post('/api/organizations/:name/scim/v2/Users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameScimV2UsersParams,
    body: ApiModel.postApiOrganizationsByNameScimV2UsersBody,
    response: {
      201: ApiModel.postApiOrganizationsByNameScimV2UsersResponse201,
      409: ApiModel.postApiOrganizationsByNameScimV2UsersResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Create SCIM user',
      description:
        'Creates a new user in the organization. If the user already exists, only `active` field will be updated to provision the user.',
      operationId: 'postApiOrganizationsByNameScimV2Users',
    },
  })
  .get('/api/organizations/:name/scim/v2/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2UsersByUserIdParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2UsersByUserIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM user',
      description: 'Retrieves a SCIM user by their ID.',
      operationId: 'getApiOrganizationsByNameScimV2UsersByUserId',
    },
  })
  .put('/api/organizations/:name/scim/v2/Users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameScimV2UsersByUserIdParams,
    body: ApiModel.putApiOrganizationsByNameScimV2UsersByUserIdBody,
    response: {
      200: ApiModel.putApiOrganizationsByNameScimV2UsersByUserIdResponse200,
      409: ApiModel.putApiOrganizationsByNameScimV2UsersByUserIdResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM user',
      description:
        "Updates a provisioned user, you'll need to provide all their information fresh - just like setting them up for the first time. Any details you don't include will be automatically removed, so make sure to include everything they need to keep their account running smoothly. Setting `active` to `false` will deprovision the user from the organization.",
      operationId: 'putApiOrganizationsByNameScimV2UsersByUserId',
    },
  })
  .delete('/api/organizations/:name/scim/v2/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameScimV2UsersByUserIdParams,
    response: { 204: ApiModel.deleteApiOrganizationsByNameScimV2UsersByUserIdResponse204 },
    detail: {
      tags: ['scim'],
      summary: 'Delete SCIM user',
      operationId: 'deleteApiOrganizationsByNameScimV2UsersByUserId',
    },
  })
  .patch('/api/organizations/:name/scim/v2/Users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiOrganizationsByNameScimV2UsersByUserIdParams,
    body: ApiModel.patchApiOrganizationsByNameScimV2UsersByUserIdBody,
    response: {
      200: ApiModel.patchApiOrganizationsByNameScimV2UsersByUserIdResponse200,
      409: ApiModel.patchApiOrganizationsByNameScimV2UsersByUserIdResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM user',
      description:
        "Update an attribute of a SCIM user. Modify individual attributes using Operations format. Just provide the changes you want to make using add, remove (only `externalId` is supported), or replace operations.\n If you set `active` to `false`, the user will be deprovisioned from the organization. \nComplicated SCIM `path` values are not supported like `emails[type eq 'work'].value`.",
      operationId: 'patchApiOrganizationsByNameScimV2UsersByUserId',
    },
  })
  .get('/api/organizations/:name/scim/v2/Groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2GroupsParams,
    query: ApiModel.getApiOrganizationsByNameScimV2GroupsQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2GroupsResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'List SCIM groups',
      description:
        'Get a list of SCIM groups. Retrieves a paginated list of all organization groups. If you provide the filter parameter, the resources for all matching groups are returned.',
      operationId: 'getApiOrganizationsByNameScimV2Groups',
    },
  })
  .post('/api/organizations/:name/scim/v2/Groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameScimV2GroupsParams,
    body: ApiModel.postApiOrganizationsByNameScimV2GroupsBody,
    response: {
      201: ApiModel.postApiOrganizationsByNameScimV2GroupsResponse201,
      409: ApiModel.postApiOrganizationsByNameScimV2GroupsResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Create SCIM group',
      description:
        'Creates a new group in the organization. The group name must be unique within the organization.',
      operationId: 'postApiOrganizationsByNameScimV2Groups',
    },
  })
  .get('/api/organizations/:name/scim/v2/Groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimV2GroupsByGroupIdParams,
    query: ApiModel.getApiOrganizationsByNameScimV2GroupsByGroupIdQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameScimV2GroupsByGroupIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM group',
      description:
        'Retrieves a group by its ID. If you provide the `excludedAttributes` parameter, the `members` attribute is not returned.',
      operationId: 'getApiOrganizationsByNameScimV2GroupsByGroupId',
    },
  })
  .put('/api/organizations/:name/scim/v2/Groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameScimV2GroupsByGroupIdParams,
    body: ApiModel.putApiOrganizationsByNameScimV2GroupsByGroupIdBody,
    response: { 200: ApiModel.putApiOrganizationsByNameScimV2GroupsByGroupIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM group',
      description:
        'Updates a group by its ID. The group name must be unique within the organization.',
      operationId: 'putApiOrganizationsByNameScimV2GroupsByGroupId',
    },
  })
  .delete('/api/organizations/:name/scim/v2/Groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameScimV2GroupsByGroupIdParams,
    response: { 204: ApiModel.deleteApiOrganizationsByNameScimV2GroupsByGroupIdResponse204 },
    detail: {
      tags: ['scim'],
      summary: 'Delete SCIM group',
      operationId: 'deleteApiOrganizationsByNameScimV2GroupsByGroupId',
    },
  })
  .patch('/api/organizations/:name/scim/v2/Groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiOrganizationsByNameScimV2GroupsByGroupIdParams,
    body: ApiModel.patchApiOrganizationsByNameScimV2GroupsByGroupIdBody,
    response: { 200: ApiModel.patchApiOrganizationsByNameScimV2GroupsByGroupIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM group',
      description:
        'Update attributes of a SCIM group. Updates individual attributes using Operations format. Just provide the changes you want to make using add, remove (only `members` is supported), or replace operations.',
      operationId: 'patchApiOrganizationsByNameScimV2GroupsByGroupId',
    },
  })
  .get('/api/organizations/:name/scim-provisioning/v2/Users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimProvisioningV2UsersParams,
    query: ApiModel.getApiOrganizationsByNameScimProvisioningV2UsersQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameScimProvisioningV2UsersResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'List SCIM-managed users',
      description:
        'Retrieves a paginated list of organization members and pending invitations managed by SCIM for non-managed organizations.',
      operationId: 'getApiOrganizationsByNameScimProvisioningV2Users',
    },
  })
  .post('/api/organizations/:name/scim-provisioning/v2/Users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameScimProvisioningV2UsersParams,
    body: ApiModel.postApiOrganizationsByNameScimProvisioningV2UsersBody,
    response: { 201: ApiModel.postApiOrganizationsByNameScimProvisioningV2UsersResponse201 },
    detail: {
      tags: ['scim'],
      summary: 'Create SCIM invitation',
      description:
        'Creates an invitation for a user to join the organization. The user must have an existing Hugging Face account.',
      operationId: 'postApiOrganizationsByNameScimProvisioningV2Users',
    },
  })
  .get('/api/organizations/:name/scim-provisioning/v2/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimProvisioningV2UsersByUserIdParams,
    response: { 200: ApiModel.getApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'SCIM provisioning user',
      description: 'Retrieves a SCIM user by their ID for non-managed organizations.',
      operationId: 'getApiOrganizationsByNameScimProvisioningV2UsersByUserId',
    },
  })
  .put('/api/organizations/:name/scim-provisioning/v2/Users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameScimProvisioningV2UsersByUserIdParams,
    body: ApiModel.putApiOrganizationsByNameScimProvisioningV2UsersByUserIdBody,
    response: {
      200: ApiModel.putApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse200,
      409: ApiModel.putApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM user',
      description:
        "Updates a provisioned user's invitation for non-managed organizations. User profile fields are not editable via SCIM for non-managed organizations.",
      operationId: 'putApiOrganizationsByNameScimProvisioningV2UsersByUserId',
    },
  })
  .delete('/api/organizations/:name/scim-provisioning/v2/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameScimProvisioningV2UsersByUserIdParams,
    response: {
      204: ApiModel.deleteApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse204,
      404: ApiModel.deleteApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse404,
    },
    detail: {
      tags: ['scim'],
      summary: 'Delete SCIM user',
      description:
        'Removes a user from the organization and deletes any pending invitations for non-managed organizations.',
      operationId: 'deleteApiOrganizationsByNameScimProvisioningV2UsersByUserId',
    },
  })
  .patch('/api/organizations/:name/scim-provisioning/v2/Users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiOrganizationsByNameScimProvisioningV2UsersByUserIdParams,
    body: ApiModel.patchApiOrganizationsByNameScimProvisioningV2UsersByUserIdBody,
    response: {
      200: ApiModel.patchApiOrganizationsByNameScimProvisioningV2UsersByUserIdResponse200,
    },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM user',
      description:
        'Modify individual attributes for non-managed organizations. Only the `active` field can be modified. User profile fields are not editable via SCIM.',
      operationId: 'patchApiOrganizationsByNameScimProvisioningV2UsersByUserId',
    },
  })
  .get('/api/organizations/:name/scim-provisioning/v2/Groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsParams,
    query: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsResponse200 },
    detail: {
      tags: ['scim'],
      summary: 'List SCIM groups',
      description:
        'Get a list of SCIM groups. Retrieves a paginated list of all organization groups. If you provide the filter parameter, the resources for all matching groups are returned.',
      operationId: 'getApiOrganizationsByNameScimProvisioningV2Groups',
    },
  })
  .post('/api/organizations/:name/scim-provisioning/v2/Groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiOrganizationsByNameScimProvisioningV2GroupsParams,
    body: ApiModel.postApiOrganizationsByNameScimProvisioningV2GroupsBody,
    response: {
      201: ApiModel.postApiOrganizationsByNameScimProvisioningV2GroupsResponse201,
      409: ApiModel.postApiOrganizationsByNameScimProvisioningV2GroupsResponse409,
    },
    detail: {
      tags: ['scim'],
      summary: 'Create SCIM group',
      description:
        'Creates a new group in the organization. The group name must be unique within the organization.',
      operationId: 'postApiOrganizationsByNameScimProvisioningV2Groups',
    },
  })
  .get('/api/organizations/:name/scim-provisioning/v2/Groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdParams,
    query: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdQuery,
    response: {
      200: ApiModel.getApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdResponse200,
    },
    detail: {
      tags: ['scim'],
      summary: 'Get SCIM group',
      description:
        'Retrieves a group by its ID. If you provide the `excludedAttributes` parameter, the `members` attribute is not returned.',
      operationId: 'getApiOrganizationsByNameScimProvisioningV2GroupsByGroupId',
    },
  })
  .put('/api/organizations/:name/scim-provisioning/v2/Groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdParams,
    body: ApiModel.putApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdBody,
    response: {
      200: ApiModel.putApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdResponse200,
    },
    detail: {
      tags: ['scim'],
      summary: 'Update SCIM group',
      description:
        'Updates a group by its ID. The group name must be unique within the organization.',
      operationId: 'putApiOrganizationsByNameScimProvisioningV2GroupsByGroupId',
    },
  })
  .delete('/api/organizations/:name/scim-provisioning/v2/Groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdParams,
    response: {
      204: ApiModel.deleteApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdResponse204,
    },
    detail: {
      tags: ['scim'],
      summary: 'Delete SCIM group',
      operationId: 'deleteApiOrganizationsByNameScimProvisioningV2GroupsByGroupId',
    },
  })
  .patch(
    '/api/organizations/:name/scim-provisioning/v2/Groups/:groupId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdParams,
      body: ApiModel.patchApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdBody,
      response: {
        200: ApiModel.patchApiOrganizationsByNameScimProvisioningV2GroupsByGroupIdResponse200,
      },
      detail: {
        tags: ['scim'],
        summary: 'Update SCIM group',
        description:
          'Update attributes of a SCIM group. Updates individual attributes using Operations format. Just provide the changes you want to make using add, remove (only `members` is supported), or replace operations.',
        operationId: 'patchApiOrganizationsByNameScimProvisioningV2GroupsByGroupId',
      },
    },
  )
  .get('/api/registry/token', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiRegistryTokenQuery,
    response: { 200: ApiModel.getApiRegistryTokenResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Registry token',
      description:
        'Mints a short-lived EdDSA JWT for the HuggingFace container registry, verifiable via the JWK at `/api/keys/jwt`.',
      operationId: 'getApiRegistryToken',
    },
  })
  .post('/api/blog/:namespace/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceCommentParams,
    body: ApiModel.postApiBlogByNamespaceCommentBody,
    response: { 201: ApiModel.postApiBlogByNamespaceCommentResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiBlogByNamespaceComment',
    },
  })
  .post('/api/blog/:namespace/comment/:commentId/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceCommentByCommentIdReplyParams,
    body: ApiModel.postApiBlogByNamespaceCommentByCommentIdReplyBody,
    response: { 201: ApiModel.postApiBlogByNamespaceCommentByCommentIdReplyResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiBlogByNamespaceCommentByCommentIdReply',
    },
  })
  .post('/api/blog/:namespace/comment/:commentId/reaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceCommentByCommentIdReactionParams,
    body: ApiModel.postApiBlogByNamespaceCommentByCommentIdReactionBody,
    detail: {
      tags: ['discussions'],
      summary: 'React to comment',
      operationId: 'postApiBlogByNamespaceCommentByCommentIdReaction',
    },
  })
  .post('/api/blog/:namespace/comment/:commentId/hide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceCommentByCommentIdHideParams,
    body: ApiModel.postApiBlogByNamespaceCommentByCommentIdHideBody,
    detail: {
      tags: ['discussions'],
      summary: 'Hide comment',
      operationId: 'postApiBlogByNamespaceCommentByCommentIdHide',
    },
  })
  .post('/api/blog/:namespace/comment/:commentId/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceCommentByCommentIdEditParams,
    body: ApiModel.postApiBlogByNamespaceCommentByCommentIdEditBody,
    detail: {
      tags: ['discussions'],
      summary: 'Update a comment',
      operationId: 'postApiBlogByNamespaceCommentByCommentIdEdit',
    },
  })
  .post('/api/blog/:namespace/:slug/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugCommentParams,
    body: ApiModel.postApiBlogByNamespaceBySlugCommentBody,
    response: { 201: ApiModel.postApiBlogByNamespaceBySlugCommentResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiBlogByNamespaceBySlugComment',
    },
  })
  .post('/api/blog/:namespace/:slug/comment/:commentId/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdReplyParams,
    body: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdReplyBody,
    response: { 201: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdReplyResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiBlogByNamespaceBySlugCommentByCommentIdReply',
    },
  })
  .post('/api/blog/:namespace/:slug/comment/:commentId/reaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdReactionParams,
    body: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdReactionBody,
    detail: {
      tags: ['discussions'],
      summary: 'React to comment',
      operationId: 'postApiBlogByNamespaceBySlugCommentByCommentIdReaction',
    },
  })
  .post('/api/blog/:namespace/:slug/comment/:commentId/hide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdHideParams,
    body: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdHideBody,
    detail: {
      tags: ['discussions'],
      summary: 'Hide comment',
      operationId: 'postApiBlogByNamespaceBySlugCommentByCommentIdHide',
    },
  })
  .post('/api/blog/:namespace/:slug/comment/:commentId/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdEditParams,
    body: ApiModel.postApiBlogByNamespaceBySlugCommentByCommentIdEditBody,
    detail: {
      tags: ['discussions'],
      summary: 'Update a comment',
      operationId: 'postApiBlogByNamespaceBySlugCommentByCommentIdEdit',
    },
  })
  .get('/api/blog/:namespace/:slug/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBlogByNamespaceBySlugResourceGroupParams,
    response: { 200: ApiModel.getApiBlogByNamespaceBySlugResourceGroupResponse200 },
    detail: {
      tags: ['blogs'],
      summary: 'Blog resource group',
      operationId: 'getApiBlogByNamespaceBySlugResourceGroup',
    },
  })
  .post('/api/blog/:namespace/:slug/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBlogByNamespaceBySlugResourceGroupParams,
    body: ApiModel.postApiBlogByNamespaceBySlugResourceGroupBody,
    response: { 200: ApiModel.postApiBlogByNamespaceBySlugResourceGroupResponse200 },
    detail: {
      tags: ['blogs'],
      summary: 'Blog resource group',
      description:
        'Assign, move, or unassign an organization-owned blog to a resource group. Pass null to unassign. User-owned blogs are not eligible.',
      operationId: 'postApiBlogByNamespaceBySlugResourceGroup',
    },
  })
  .get('/api/blog/zh', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiBlogZhQuery,
    detail: { tags: ['blogs'], summary: 'List blogs', operationId: 'getApiBlogZh' },
  })
  .get('/api/docs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiDocsResponse200 },
    detail: {
      tags: ['docs'],
      summary: 'List docs',
      description: 'Get list of available documentation',
      operationId: 'getApiDocs',
    },
  })
  .get('/api/docs/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDocsSearchQuery,
    response: { 200: ApiModel.getApiDocsSearchResponse200 },
    detail: {
      tags: ['docs'],
      summary: 'Search docs',
      description: 'Search any Hugging Face documentation',
      operationId: 'getApiDocsSearch',
    },
  })
  .get('/api/docs/search/full-text', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDocsSearchFullTextQuery,
    response: { 200: ApiModel.getApiDocsSearchFullTextResponse200 },
    detail: {
      tags: ['docs'],
      summary: 'Full-text search docs',
      description: 'Full-text search across Hugging Face documentation',
      operationId: 'getApiDocsSearchFullText',
    },
  })
  .get('/api/whoami-v2', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiWhoamiV2Response200 },
    detail: {
      tags: ['auth'],
      summary: 'Get user info',
      description: 'Get information about the user and auth method used',
      operationId: 'getApiWhoamiV2',
    },
  })
  .get('/api/organizations/:name/billing/usage-v2', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingUsageV2Params,
    query: ApiModel.getApiOrganizationsByNameBillingUsageV2Query,
    detail: {
      tags: ['orgs'],
      summary: 'Get org usage',
      description: 'Get org usage for a given period',
      operationId: 'getApiOrganizationsByNameBillingUsageV2',
    },
  })
  .get('/api/organizations/:name/billing/usage-by-resource-group', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingUsageByResourceGroupParams,
    query: ApiModel.getApiOrganizationsByNameBillingUsageByResourceGroupQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameBillingUsageByResourceGroupResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Resource group usage',
      description:
        'Get org usage breakdown per resource group, returned as a time-series of monthly periods. Window is [startDate, endDate], defaults to the current month. Both dates must fall within the last 12 months. Storage values are the peak observed within each monthly period.',
      operationId: 'getApiOrganizationsByNameBillingUsageByResourceGroup',
    },
  })
  .get('/api/organizations/:name/billing/usage-by-inference-session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingUsageByInferenceSessionParams,
    query: ApiModel.getApiOrganizationsByNameBillingUsageByInferenceSessionQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameBillingUsageByInferenceSessionResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Session inference usage',
      description:
        'Get org inference-provider usage broken down per session id, as a time-series of monthly periods.',
      operationId: 'getApiOrganizationsByNameBillingUsageByInferenceSession',
    },
  })
  .get('/api/organizations/:name/billing/usage/inference', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingUsageInferenceParams,
    query: ApiModel.getApiOrganizationsByNameBillingUsageInferenceQuery,
    response: { 200: ApiModel.getApiOrganizationsByNameBillingUsageInferenceResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Inference usage',
      description:
        'Get org inference-provider usage per member, model and provider, returned as a time-series of daily periods. Window is [startDate, endDate], defaults to the current month. Both dates must fall within the last 12 months. Returns up to `limit` periods, follow the `Link` header for the next ones. Requests are included up to 2 hours after they are made.',
      operationId: 'getApiOrganizationsByNameBillingUsageInference',
    },
  })
  .get('/api/organizations/:name/billing/usage/live', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingUsageLiveParams,
    detail: {
      tags: ['orgs'],
      summary: 'Stream usage',
      description: 'Get live usage for org',
      operationId: 'getApiOrganizationsByNameBillingUsageLive',
    },
  })
  .get('/api/organizations/:name/billing/credits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameBillingCreditsParams,
    response: { 200: ApiModel.getApiOrganizationsByNameBillingCreditsResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Get org credits',
      description:
        "Get the org's credits balance, with each purchased, granted and monthly included balance and its expiry date",
      operationId: 'getApiOrganizationsByNameBillingCredits',
    },
  })
  .post(
    '/api/organizations/:name/billing/prepaid-credits/purchase-link',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiOrganizationsByNameBillingPrepaidCreditsPurchaseLinkParams,
      body: ApiModel.postApiOrganizationsByNameBillingPrepaidCreditsPurchaseLinkBody,
      response: {
        200: ApiModel.postApiOrganizationsByNameBillingPrepaidCreditsPurchaseLinkResponse200,
      },
      detail: {
        tags: ['orgs'],
        summary: 'Credits purchase link',
        description:
          'Get a link to the org billing page with a credits purchase prefilled, also sent to the requesting user by email. Nothing is charged until they confirm the purchase on that page.',
        operationId: 'postApiOrganizationsByNameBillingPrepaidCreditsPurchaseLink',
      },
    },
  )
  .get('/api/settings/billing/credits', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsBillingCreditsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get credits',
      description:
        "Get the user's credits balance, with each purchased, granted and monthly included balance and its expiry date",
      operationId: 'getApiSettingsBillingCredits',
    },
  })
  .post('/api/settings/billing/prepaid-credits/purchase-link', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiSettingsBillingPrepaidCreditsPurchaseLinkBody,
    response: { 200: ApiModel.postApiSettingsBillingPrepaidCreditsPurchaseLinkResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Credits purchase link',
      description:
        'Get a link to the billing page with a credits purchase prefilled, also sent to the user by email. Nothing is charged until the user confirms the purchase on that page.',
      operationId: 'postApiSettingsBillingPrepaidCreditsPurchaseLink',
    },
  })
  .get('/api/settings/billing/usage-v2', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsBillingUsageV2Query,
    detail: {
      tags: ['users'],
      summary: 'Get user usage',
      description: 'Get user usage for a given period',
      operationId: 'getApiSettingsBillingUsageV2',
    },
  })
  .get('/api/settings/billing/usage-by-inference-session', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSettingsBillingUsageByInferenceSessionQuery,
    response: { 200: ApiModel.getApiSettingsBillingUsageByInferenceSessionResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Session inference usage',
      description: 'Get user inference-provider usage broken down per session id',
      operationId: 'getApiSettingsBillingUsageByInferenceSession',
    },
  })
  .get('/api/settings/billing/usage/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSettingsBillingUsageJobsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get jobs usage',
      description: 'Get user Jobs usage for current subscription period',
      operationId: 'getApiSettingsBillingUsageJobs',
    },
  })
  .get('/api/settings/billing/usage/live', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['users'],
      summary: 'Stream usage',
      description: 'Get live usage for user',
      operationId: 'getApiSettingsBillingUsageLive',
    },
  })
  .get('/api/settings/metrics/live', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['users'],
      summary: 'Stream metrics',
      description:
        'Get live usage and running jobs count for the logged-in user, over a single SSE connection',
      operationId: 'getApiSettingsMetricsLive',
    },
  })
  .get('/api/users/:username/billing/usage/live', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameBillingUsageLiveParams,
    detail: {
      tags: ['users'],
      summary: 'Stream usage',
      description: 'Get live usage for user',
      operationId: 'getApiUsersByUsernameBillingUsageLive',
    },
  })
  .get('/api/users/:username/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameOverviewParams,
    response: { 200: ApiModel.getApiUsersByUsernameOverviewResponse200 },
    detail: {
      tags: ['users'],
      summary: 'User overview',
      operationId: 'getApiUsersByUsernameOverview',
    },
  })
  .get('/api/users/:username/socials', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameSocialsParams,
    response: { 200: ApiModel.getApiUsersByUsernameSocialsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get social handles',
      description: "Get a user's social media handles",
      operationId: 'getApiUsersByUsernameSocials',
    },
  })
  .get('/api/users/:username/avatar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameAvatarParams,
    query: ApiModel.getApiUsersByUsernameAvatarQuery,
    response: { 200: ApiModel.getApiUsersByUsernameAvatarResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Retrieve user avatar',
      description:
        'This endpoint returns a JSON with the avatar URL for the user.\n\nIf called with the `Sec-Fetch-Dest: image` header, it instead redirects to the avatar URL',
      operationId: 'getApiUsersByUsernameAvatar',
    },
  })
  .get('/api/users/:username/likes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameLikesParams,
    query: ApiModel.getApiUsersByUsernameLikesQuery,
    response: { 200: ApiModel.getApiUsersByUsernameLikesResponse200 },
    detail: {
      tags: ['users'],
      summary: 'List user likes',
      description: 'List public repos liked by a user',
      operationId: 'getApiUsersByUsernameLikes',
    },
  })
  .get('/api/users/:username/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameFollowersParams,
    query: ApiModel.getApiUsersByUsernameFollowersQuery,
    response: { 200: ApiModel.getApiUsersByUsernameFollowersResponse200 },
    detail: {
      tags: ['users'],
      summary: 'List user followers',
      operationId: 'getApiUsersByUsernameFollowers',
    },
  })
  .get('/api/users/:username/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameFollowingParams,
    query: ApiModel.getApiUsersByUsernameFollowingQuery,
    response: { 200: ApiModel.getApiUsersByUsernameFollowingResponse200 },
    detail: {
      tags: ['users'],
      summary: 'List followed users',
      operationId: 'getApiUsersByUsernameFollowing',
    },
  })
  .get('/api/users/:username/following/orgs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiUsersByUsernameFollowingOrgsParams,
    query: ApiModel.getApiUsersByUsernameFollowingOrgsQuery,
    response: { 200: ApiModel.getApiUsersByUsernameFollowingOrgsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'List followed organizations',
      operationId: 'getApiUsersByUsernameFollowingOrgs',
    },
  })
  .get('/api/organizations/:name/socials', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiOrganizationsByNameSocialsParams,
    response: { 200: ApiModel.getApiOrganizationsByNameSocialsResponse200 },
    detail: {
      tags: ['orgs'],
      summary: 'Get social handles',
      description: "Get an organization's social media handles",
      operationId: 'getApiOrganizationsByNameSocials',
    },
  })
  .get('/api/avatars/:namespace', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAvatarsByNamespaceParams,
    detail: {
      tags: ['users', 'orgs'],
      summary: 'Get avatar',
      description:
        'Display the avatar for any user or organization. This endpoint redirects to the avatar URL for either a user or an organization',
      operationId: 'getApiAvatarsByNamespace',
    },
  })
  .post('/api/inference-endpoints/:namespace/auth-check/:perms', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiInferenceEndpointsByNamespaceAuthCheckByPermsParams,
    query: ApiModel.postApiInferenceEndpointsByNamespaceAuthCheckByPermsQuery,
    response: {
      200: ApiModel.postApiInferenceEndpointsByNamespaceAuthCheckByPermsResponse200,
      207: ApiModel.postApiInferenceEndpointsByNamespaceAuthCheckByPermsResponse207,
    },
    detail: {
      tags: ['inference-endpoints'],
      summary: 'Check access',
      description: 'Check if the user has access to the inference endpoint',
      operationId: 'postApiInferenceEndpointsByNamespaceAuthCheckByPerms',
    },
  })
  .post(
    '/api/inference-endpoints/:namespace/:endpoint/auth-check/:perms',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.postApiInferenceEndpointsByNamespaceByEndpointAuthCheckByPermsParams,
      query: ApiModel.postApiInferenceEndpointsByNamespaceByEndpointAuthCheckByPermsQuery,
      response: {
        200: ApiModel.postApiInferenceEndpointsByNamespaceByEndpointAuthCheckByPermsResponse200,
        207: ApiModel.postApiInferenceEndpointsByNamespaceByEndpointAuthCheckByPermsResponse207,
      },
      detail: {
        tags: ['inference-endpoints'],
        summary: 'Check access',
        description: 'Check if the user has access to the inference endpoint',
        operationId: 'postApiInferenceEndpointsByNamespaceByEndpointAuthCheckByPerms',
      },
    },
  )
  .post('/api/jobs/:namespace/auth-check/:perms', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsByNamespaceAuthCheckByPermsParams,
    response: { 200: ApiModel.postApiJobsByNamespaceAuthCheckByPermsResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Check access',
      description: 'Check if the user has access to jobs in the namespace',
      operationId: 'postApiJobsByNamespaceAuthCheckByPerms',
    },
  })
  .post('/api/jobs/:namespace/:jobId/auth-check/:perms', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsByNamespaceByJobIdAuthCheckByPermsParams,
    response: { 200: ApiModel.postApiJobsByNamespaceByJobIdAuthCheckByPermsResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Check access',
      description: 'Check if the user has access to jobs in the namespace',
      operationId: 'postApiJobsByNamespaceByJobIdAuthCheckByPerms',
    },
  })
  .get('/api/models/:namespace/:repo/likers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoLikersParams,
    query: ApiModel.getApiModelsByNamespaceByRepoLikersQuery,
    detail: {
      tags: ['models'],
      summary: 'List likers',
      operationId: 'getApiModelsByNamespaceByRepoLikers',
    },
  })
  .get('/api/datasets/:namespace/:repo/likers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoLikersParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoLikersQuery,
    detail: {
      tags: ['datasets'],
      summary: 'List likers',
      operationId: 'getApiDatasetsByNamespaceByRepoLikers',
    },
  })
  .get('/api/spaces/:namespace/:repo/likers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoLikersParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoLikersQuery,
    detail: {
      tags: ['spaces'],
      summary: 'List likers',
      operationId: 'getApiSpacesByNamespaceByRepoLikers',
    },
  })
  .get('/api/kernels/:namespace/:repo/likers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKernelsByNamespaceByRepoLikersParams,
    query: ApiModel.getApiKernelsByNamespaceByRepoLikersQuery,
    detail: {
      tags: ['kernels'],
      summary: 'List likers',
      operationId: 'getApiKernelsByNamespaceByRepoLikers',
    },
  })
  .get('/api/models/:namespace/:repo/treesize/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoTreesizeByRevByPathParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoTreesizeByRevByPathResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get folder size',
      description:
        'Get the total size of a repository at a given revision, optionally under a specific subpath. Returns the total size in bytes of all files under the specified path (recursively). If a file is stored via Xet/LFS, the LFS file size is used.',
      operationId: 'getApiModelsByNamespaceByRepoTreesizeByRevByPath',
    },
  })
  .get('/api/spaces/:namespace/:repo/treesize/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoTreesizeByRevByPathParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoTreesizeByRevByPathResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get folder size',
      description:
        'Get the total size of a repository at a given revision, optionally under a specific subpath. Returns the total size in bytes of all files under the specified path (recursively). If a file is stored via Xet/LFS, the LFS file size is used.',
      operationId: 'getApiSpacesByNamespaceByRepoTreesizeByRevByPath',
    },
  })
  .get('/api/datasets/:namespace/:repo/treesize/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoTreesizeByRevByPathParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoTreesizeByRevByPathResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get folder size',
      description:
        'Get the total size of a repository at a given revision, optionally under a specific subpath. Returns the total size in bytes of all files under the specified path (recursively). If a file is stored via Xet/LFS, the LFS file size is used.',
      operationId: 'getApiDatasetsByNamespaceByRepoTreesizeByRevByPath',
    },
  })
  .get('/api/models/:namespace/:repo/safetensors-metadata/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoSafetensorsMetadataByPathParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoSafetensorsMetadataByPathResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get safetensors metadata',
      description:
        "Get the parsed headers of all the shards of a sharded safetensors model in a single request, instead of reading the index and then the header of every shard.\n\nOnly the `main` revision is served: the `ETag` is the commit sha of `main`, and requests with a matching `If-None-Match` get a 304. Returns 400 when the path isn't a `.safetensors.index.json` file and 422 when the files can't be parsed.\n\nThe response is brotli-compressed when the client accepts it, otherwise gzip-compressed or plain JSON.",
      operationId: 'getApiModelsByNamespaceByRepoSafetensorsMetadataByPath',
    },
  })
  .get('/api/models/:namespace/:repo/lfs-files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoLfsFilesParams,
    query: ApiModel.getApiModelsByNamespaceByRepoLfsFilesQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoLfsFilesResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List Large files',
      description: 'List Xet/LFS files for a repo',
      operationId: 'getApiModelsByNamespaceByRepoLfsFiles',
    },
  })
  .get('/api/datasets/:namespace/:repo/lfs-files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoLfsFilesParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoLfsFilesQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoLfsFilesResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List Large files',
      description: 'List Xet/LFS files for a repo',
      operationId: 'getApiDatasetsByNamespaceByRepoLfsFiles',
    },
  })
  .get('/api/spaces/:namespace/:repo/lfs-files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoLfsFilesParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoLfsFilesQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoLfsFilesResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List Large files',
      description: 'List Xet/LFS files for a repo',
      operationId: 'getApiSpacesByNamespaceByRepoLfsFiles',
    },
  })
  .post('/api/models/:namespace/:repo/lfs-files/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoLfsFilesBatchParams,
    body: ApiModel.postApiModelsByNamespaceByRepoLfsFilesBatchBody,
    detail: {
      tags: ['models'],
      summary: 'Delete Large files',
      description: 'Delete Xet/LFS files in batch',
      operationId: 'postApiModelsByNamespaceByRepoLfsFilesBatch',
    },
  })
  .post('/api/datasets/:namespace/:repo/lfs-files/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesBatchParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesBatchBody,
    detail: {
      tags: ['datasets'],
      summary: 'Delete Large files',
      description: 'Delete Xet/LFS files in batch',
      operationId: 'postApiDatasetsByNamespaceByRepoLfsFilesBatch',
    },
  })
  .post('/api/spaces/:namespace/:repo/lfs-files/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesBatchParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesBatchBody,
    detail: {
      tags: ['spaces'],
      summary: 'Delete Large files',
      description: 'Delete Xet/LFS files in batch',
      operationId: 'postApiSpacesByNamespaceByRepoLfsFilesBatch',
    },
  })
  .delete('/api/models/:namespace/:repo/lfs-files/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiModelsByNamespaceByRepoLfsFilesByShaParams,
    query: ApiModel.deleteApiModelsByNamespaceByRepoLfsFilesByShaQuery,
    detail: {
      tags: ['models'],
      summary: 'Delete Large file',
      description: 'Delete a Xet/LFS file',
      operationId: 'deleteApiModelsByNamespaceByRepoLfsFilesBySha',
    },
  })
  .delete('/api/datasets/:namespace/:repo/lfs-files/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiDatasetsByNamespaceByRepoLfsFilesByShaParams,
    query: ApiModel.deleteApiDatasetsByNamespaceByRepoLfsFilesByShaQuery,
    detail: {
      tags: ['datasets'],
      summary: 'Delete Large file',
      description: 'Delete a Xet/LFS file',
      operationId: 'deleteApiDatasetsByNamespaceByRepoLfsFilesBySha',
    },
  })
  .delete('/api/spaces/:namespace/:repo/lfs-files/:sha', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoLfsFilesByShaParams,
    query: ApiModel.deleteApiSpacesByNamespaceByRepoLfsFilesByShaQuery,
    detail: {
      tags: ['spaces'],
      summary: 'Delete Large file',
      description: 'Delete a Xet/LFS file',
      operationId: 'deleteApiSpacesByNamespaceByRepoLfsFilesBySha',
    },
  })
  .post('/api/models/:namespace/:repo/lfs-files/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoLfsFilesDuplicateParams,
    body: ApiModel.postApiModelsByNamespaceByRepoLfsFilesDuplicateBody,
    response: {
      200: ApiModel.postApiModelsByNamespaceByRepoLfsFilesDuplicateResponse200,
      207: ApiModel.postApiModelsByNamespaceByRepoLfsFilesDuplicateResponse207,
    },
    detail: {
      tags: ['models'],
      summary: 'Duplicate xet files',
      description:
        'Duplicate xet-stored files from this repo (source) into another repo (target) by xet hash, without re-uploading file bytes. The caller must then commit the files with their sha256/size as usual.',
      operationId: 'postApiModelsByNamespaceByRepoLfsFilesDuplicate',
    },
  })
  .post('/api/kernels/:namespace/:repo/lfs-files/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiKernelsByNamespaceByRepoLfsFilesDuplicateParams,
    body: ApiModel.postApiKernelsByNamespaceByRepoLfsFilesDuplicateBody,
    response: {
      200: ApiModel.postApiKernelsByNamespaceByRepoLfsFilesDuplicateResponse200,
      207: ApiModel.postApiKernelsByNamespaceByRepoLfsFilesDuplicateResponse207,
    },
    detail: {
      tags: ['kernels'],
      summary: 'Duplicate xet files',
      description:
        'Duplicate xet-stored files from this repo (source) into another repo (target) by xet hash, without re-uploading file bytes. The caller must then commit the files with their sha256/size as usual.',
      operationId: 'postApiKernelsByNamespaceByRepoLfsFilesDuplicate',
    },
  })
  .post('/api/datasets/:namespace/:repo/lfs-files/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesDuplicateParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesDuplicateBody,
    response: {
      200: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesDuplicateResponse200,
      207: ApiModel.postApiDatasetsByNamespaceByRepoLfsFilesDuplicateResponse207,
    },
    detail: {
      tags: ['datasets'],
      summary: 'Duplicate xet files',
      description:
        'Duplicate xet-stored files from this repo (source) into another repo (target) by xet hash, without re-uploading file bytes. The caller must then commit the files with their sha256/size as usual.',
      operationId: 'postApiDatasetsByNamespaceByRepoLfsFilesDuplicate',
    },
  })
  .post('/api/spaces/:namespace/:repo/lfs-files/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesDuplicateParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesDuplicateBody,
    response: {
      200: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesDuplicateResponse200,
      207: ApiModel.postApiSpacesByNamespaceByRepoLfsFilesDuplicateResponse207,
    },
    detail: {
      tags: ['spaces'],
      summary: 'Duplicate xet files',
      description:
        'Duplicate xet-stored files from this repo (source) into another repo (target) by xet hash, without re-uploading file bytes. The caller must then commit the files with their sha256/size as usual.',
      operationId: 'postApiSpacesByNamespaceByRepoLfsFilesDuplicate',
    },
  })
  .post('/api/buckets/:namespace/:repo/lfs-files/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBucketsByNamespaceByRepoLfsFilesDuplicateParams,
    body: ApiModel.postApiBucketsByNamespaceByRepoLfsFilesDuplicateBody,
    response: {
      200: ApiModel.postApiBucketsByNamespaceByRepoLfsFilesDuplicateResponse200,
      207: ApiModel.postApiBucketsByNamespaceByRepoLfsFilesDuplicateResponse207,
    },
    detail: {
      tags: ['buckets'],
      summary: 'Duplicate xet files',
      description:
        'Duplicate xet-stored files from this repo (source) into another repo (target) by xet hash, without re-uploading file bytes. The caller must then commit the files with their sha256/size as usual.',
      operationId: 'postApiBucketsByNamespaceByRepoLfsFilesDuplicate',
    },
  })
  .get('/api/models/:namespace/:repo/commits/:rev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoCommitsByRevParams,
    query: ApiModel.getApiModelsByNamespaceByRepoCommitsByRevQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoCommitsByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List commits',
      operationId: 'getApiModelsByNamespaceByRepoCommitsByRev',
    },
  })
  .get('/api/spaces/:namespace/:repo/commits/:rev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoCommitsByRevParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoCommitsByRevQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoCommitsByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List commits',
      operationId: 'getApiSpacesByNamespaceByRepoCommitsByRev',
    },
  })
  .get('/api/datasets/:namespace/:repo/commits/:rev', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoCommitsByRevParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoCommitsByRevQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoCommitsByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List commits',
      operationId: 'getApiDatasetsByNamespaceByRepoCommitsByRev',
    },
  })
  .get('/api/models/:namespace/:repo/refs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoRefsParams,
    query: ApiModel.getApiModelsByNamespaceByRepoRefsQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoRefsResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List references',
      operationId: 'getApiModelsByNamespaceByRepoRefs',
    },
  })
  .get('/api/datasets/:namespace/:repo/refs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoRefsParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoRefsQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoRefsResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List references',
      operationId: 'getApiDatasetsByNamespaceByRepoRefs',
    },
  })
  .get('/api/spaces/:namespace/:repo/refs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoRefsParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoRefsQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoRefsResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List references',
      operationId: 'getApiSpacesByNamespaceByRepoRefs',
    },
  })
  .get('/api/models/:namespace/:repo/compare/:compare', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoCompareByCompareParams,
    query: ApiModel.getApiModelsByNamespaceByRepoCompareByCompareQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoCompareByCompareResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get compare rev',
      operationId: 'getApiModelsByNamespaceByRepoCompareByCompare',
    },
  })
  .get('/api/datasets/:namespace/:repo/compare/:compare', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoCompareByCompareParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoCompareByCompareQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoCompareByCompareResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get compare rev',
      operationId: 'getApiDatasetsByNamespaceByRepoCompareByCompare',
    },
  })
  .get('/api/spaces/:namespace/:repo/compare/:compare', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoCompareByCompareParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoCompareByCompareQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoCompareByCompareResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get compare rev',
      operationId: 'getApiSpacesByNamespaceByRepoCompareByCompare',
    },
  })
  .post('/api/models/:namespace/:repo/paths-info/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoPathsInfoByRevParams,
    body: ApiModel.postApiModelsByNamespaceByRepoPathsInfoByRevBody,
    response: { 200: ApiModel.postApiModelsByNamespaceByRepoPathsInfoByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List paths info',
      operationId: 'postApiModelsByNamespaceByRepoPathsInfoByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/paths-info/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoPathsInfoByRevParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoPathsInfoByRevBody,
    response: { 200: ApiModel.postApiDatasetsByNamespaceByRepoPathsInfoByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List paths info',
      operationId: 'postApiDatasetsByNamespaceByRepoPathsInfoByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/paths-info/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoPathsInfoByRevParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoPathsInfoByRevBody,
    response: { 200: ApiModel.postApiSpacesByNamespaceByRepoPathsInfoByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List paths info',
      operationId: 'postApiSpacesByNamespaceByRepoPathsInfoByRev',
    },
  })
  .post('/api/models/:namespace/:repo/preupload/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoPreuploadByRevParams,
    body: ApiModel.postApiModelsByNamespaceByRepoPreuploadByRevBody,
    response: {
      200: ApiModel.postApiModelsByNamespaceByRepoPreuploadByRevResponse200,
      422: ApiModel.postApiModelsByNamespaceByRepoPreuploadByRevResponse422,
    },
    detail: {
      tags: ['models'],
      summary: 'Check upload method',
      description:
        'Check if a file should be uploaded through the Large File mechanism or directly.',
      operationId: 'postApiModelsByNamespaceByRepoPreuploadByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/preupload/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoPreuploadByRevParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoPreuploadByRevBody,
    response: {
      200: ApiModel.postApiSpacesByNamespaceByRepoPreuploadByRevResponse200,
      422: ApiModel.postApiSpacesByNamespaceByRepoPreuploadByRevResponse422,
    },
    detail: {
      tags: ['spaces'],
      summary: 'Check upload method',
      description:
        'Check if a file should be uploaded through the Large File mechanism or directly.',
      operationId: 'postApiSpacesByNamespaceByRepoPreuploadByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/preupload/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoPreuploadByRevParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoPreuploadByRevBody,
    response: {
      200: ApiModel.postApiDatasetsByNamespaceByRepoPreuploadByRevResponse200,
      422: ApiModel.postApiDatasetsByNamespaceByRepoPreuploadByRevResponse422,
    },
    detail: {
      tags: ['datasets'],
      summary: 'Check upload method',
      description:
        'Check if a file should be uploaded through the Large File mechanism or directly.',
      operationId: 'postApiDatasetsByNamespaceByRepoPreuploadByRev',
    },
  })
  .get('/api/models/:namespace/:repo/xet-write-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoXetWriteTokenByRevParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoXetWriteTokenByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Xet write token',
      description: 'Get a write short-lived access token for XET upload',
      operationId: 'getApiModelsByNamespaceByRepoXetWriteTokenByRev',
    },
  })
  .get('/api/spaces/:namespace/:repo/xet-write-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoXetWriteTokenByRevParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoXetWriteTokenByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Xet write token',
      description: 'Get a write short-lived access token for XET upload',
      operationId: 'getApiSpacesByNamespaceByRepoXetWriteTokenByRev',
    },
  })
  .get('/api/datasets/:namespace/:repo/xet-write-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoXetWriteTokenByRevParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoXetWriteTokenByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Xet write token',
      description: 'Get a write short-lived access token for XET upload',
      operationId: 'getApiDatasetsByNamespaceByRepoXetWriteTokenByRev',
    },
  })
  .get('/api/buckets/:namespace/:repo/xet-write-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoXetWriteTokenParams,
    response: { 200: ApiModel.getApiBucketsByNamespaceByRepoXetWriteTokenResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Xet write token',
      description: 'Get a write short-lived access token for XET upload',
      operationId: 'getApiBucketsByNamespaceByRepoXetWriteToken',
    },
  })
  .get('/api/containers/:namespace/:repo/xet-write-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceByRepoXetWriteTokenParams,
    response: { 200: ApiModel.getApiContainersByNamespaceByRepoXetWriteTokenResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Xet write token',
      description: 'Get a write short-lived access token for XET upload',
      operationId: 'getApiContainersByNamespaceByRepoXetWriteToken',
    },
  })
  .get('/api/models/:namespace/:repo/xet-read-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoXetReadTokenByRevParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoXetReadTokenByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Xet read token',
      description: 'Get a read short-lived access token for XET',
      operationId: 'getApiModelsByNamespaceByRepoXetReadTokenByRev',
    },
  })
  .get('/api/spaces/:namespace/:repo/xet-read-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoXetReadTokenByRevParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoXetReadTokenByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Xet read token',
      description: 'Get a read short-lived access token for XET',
      operationId: 'getApiSpacesByNamespaceByRepoXetReadTokenByRev',
    },
  })
  .get('/api/datasets/:namespace/:repo/xet-read-token/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoXetReadTokenByRevParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoXetReadTokenByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Xet read token',
      description: 'Get a read short-lived access token for XET',
      operationId: 'getApiDatasetsByNamespaceByRepoXetReadTokenByRev',
    },
  })
  .get('/api/buckets/:namespace/:repo/xet-read-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoXetReadTokenParams,
    response: { 200: ApiModel.getApiBucketsByNamespaceByRepoXetReadTokenResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Xet read token',
      description: 'Get a read short-lived access token for XET',
      operationId: 'getApiBucketsByNamespaceByRepoXetReadToken',
    },
  })
  .get('/api/containers/:namespace/:repo/xet-read-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceByRepoXetReadTokenParams,
    response: { 200: ApiModel.getApiContainersByNamespaceByRepoXetReadTokenResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Xet read token',
      description: 'Get a read short-lived access token for XET',
      operationId: 'getApiContainersByNamespaceByRepoXetReadToken',
    },
  })
  .post('/api/models/:namespace/:repo/commit/:rev', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoCommitByRevParams,
    query: ApiModel.postApiModelsByNamespaceByRepoCommitByRevQuery,
    headers: ApiModel.postApiModelsByNamespaceByRepoCommitByRevHeaders,
    response: { 200: ApiModel.postApiModelsByNamespaceByRepoCommitByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Commit',
      description:
        'For legacy reason, we support both `application/json` and `application/x-ndjson` but we recommend using `application/x-ndjson` to create a commit.\n\nJSON-lines payload:\n```json\n{\n  "key": "header",\n  "value": {\n    "summary": "string (REQUIRED)",\n    "description": "string (OPTIONAL - defaults to empty string)",\n    "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  }\n}\n{\n  "key": "file",\n  "value": {\n    "path": "string (REQUIRED)",\n    "content": "string (OPTIONAL - required if oldPath not set)",\n    "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n{\n  "key": "deletedEntry",\n  "value": {\n    "path": "string (REQUIRED)"\n  }\n}\n{\n  "key": "lfsFile",\n  "value": {\n    "path": "string (REQUIRED - max 1000 chars)",\n    "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n    "algo": "sha256 (OPTIONAL - only sha256 supported)",\n    "size": "number (OPTIONAL - required if oldPath is set)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n```\n\nJSON payload:\n```json\n{\n  "summary": "string (REQUIRED)",\n  "description": "string (OPTIONAL - defaults to empty string)",\n  "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  "files": [\n    {\n      "path": "string (REQUIRED)",\n      "content": "string (OPTIONAL - required if oldPath not set)",\n      "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ],\n  "deletedEntries": [\n    {\n      "path": "string (REQUIRED)"\n    }\n  ],\n  "lfsFiles": [\n    {\n      "path": "string (REQUIRED - max 1000 chars)",\n      "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n      "algo": "sha256 (OPTIONAL - only sha256 supported)",\n      "size": "number (OPTIONAL - required if oldPath is set)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ]\n}\n```\n',
      operationId: 'postApiModelsByNamespaceByRepoCommitByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/commit/:rev', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoCommitByRevParams,
    query: ApiModel.postApiDatasetsByNamespaceByRepoCommitByRevQuery,
    headers: ApiModel.postApiDatasetsByNamespaceByRepoCommitByRevHeaders,
    response: { 200: ApiModel.postApiDatasetsByNamespaceByRepoCommitByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Commit',
      description:
        'For legacy reason, we support both `application/json` and `application/x-ndjson` but we recommend using `application/x-ndjson` to create a commit.\n\nJSON-lines payload:\n```json\n{\n  "key": "header",\n  "value": {\n    "summary": "string (REQUIRED)",\n    "description": "string (OPTIONAL - defaults to empty string)",\n    "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  }\n}\n{\n  "key": "file",\n  "value": {\n    "path": "string (REQUIRED)",\n    "content": "string (OPTIONAL - required if oldPath not set)",\n    "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n{\n  "key": "deletedEntry",\n  "value": {\n    "path": "string (REQUIRED)"\n  }\n}\n{\n  "key": "lfsFile",\n  "value": {\n    "path": "string (REQUIRED - max 1000 chars)",\n    "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n    "algo": "sha256 (OPTIONAL - only sha256 supported)",\n    "size": "number (OPTIONAL - required if oldPath is set)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n```\n\nJSON payload:\n```json\n{\n  "summary": "string (REQUIRED)",\n  "description": "string (OPTIONAL - defaults to empty string)",\n  "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  "files": [\n    {\n      "path": "string (REQUIRED)",\n      "content": "string (OPTIONAL - required if oldPath not set)",\n      "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ],\n  "deletedEntries": [\n    {\n      "path": "string (REQUIRED)"\n    }\n  ],\n  "lfsFiles": [\n    {\n      "path": "string (REQUIRED - max 1000 chars)",\n      "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n      "algo": "sha256 (OPTIONAL - only sha256 supported)",\n      "size": "number (OPTIONAL - required if oldPath is set)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ]\n}\n```\n',
      operationId: 'postApiDatasetsByNamespaceByRepoCommitByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/commit/:rev', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoCommitByRevParams,
    query: ApiModel.postApiSpacesByNamespaceByRepoCommitByRevQuery,
    headers: ApiModel.postApiSpacesByNamespaceByRepoCommitByRevHeaders,
    response: { 200: ApiModel.postApiSpacesByNamespaceByRepoCommitByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Commit',
      description:
        'For legacy reason, we support both `application/json` and `application/x-ndjson` but we recommend using `application/x-ndjson` to create a commit.\n\nJSON-lines payload:\n```json\n{\n  "key": "header",\n  "value": {\n    "summary": "string (REQUIRED)",\n    "description": "string (OPTIONAL - defaults to empty string)",\n    "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  }\n}\n{\n  "key": "file",\n  "value": {\n    "path": "string (REQUIRED)",\n    "content": "string (OPTIONAL - required if oldPath not set)",\n    "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n{\n  "key": "deletedEntry",\n  "value": {\n    "path": "string (REQUIRED)"\n  }\n}\n{\n  "key": "lfsFile",\n  "value": {\n    "path": "string (REQUIRED - max 1000 chars)",\n    "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n    "algo": "sha256 (OPTIONAL - only sha256 supported)",\n    "size": "number (OPTIONAL - required if oldPath is set)",\n    "oldPath": "string (OPTIONAL - for move/rename operations)"\n  }\n}\n```\n\nJSON payload:\n```json\n{\n  "summary": "string (REQUIRED)",\n  "description": "string (OPTIONAL - defaults to empty string)",\n  "parentCommit": "string (OPTIONAL - 40-character hex SHA)"\n  "files": [\n    {\n      "path": "string (REQUIRED)",\n      "content": "string (OPTIONAL - required if oldPath not set)",\n      "encoding": "utf-8 | base64 (OPTIONAL - defaults to utf-8)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ],\n  "deletedEntries": [\n    {\n      "path": "string (REQUIRED)"\n    }\n  ],\n  "lfsFiles": [\n    {\n      "path": "string (REQUIRED - max 1000 chars)",\n      "oid": "string (OPTIONAL - required if oldPath not set, 64 hex chars)",\n      "algo": "sha256 (OPTIONAL - only sha256 supported)",\n      "size": "number (OPTIONAL - required if oldPath is set)",\n      "oldPath": "string (OPTIONAL - for move/rename operations)"\n    }\n  ]\n}\n```\n',
      operationId: 'postApiSpacesByNamespaceByRepoCommitByRev',
    },
  })
  .post('/api/models/:namespace/:repo/tag/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoTagByRevParams,
    body: ApiModel.postApiModelsByNamespaceByRepoTagByRevBody,
    detail: {
      tags: ['models'],
      summary: 'Create tag',
      operationId: 'postApiModelsByNamespaceByRepoTagByRev',
    },
  })
  .delete('/api/models/:namespace/:repo/tag/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiModelsByNamespaceByRepoTagByRevParams,
    detail: {
      tags: ['models'],
      summary: 'Delete a tag',
      operationId: 'deleteApiModelsByNamespaceByRepoTagByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/tag/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoTagByRevParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoTagByRevBody,
    detail: {
      tags: ['spaces'],
      summary: 'Create tag',
      operationId: 'postApiSpacesByNamespaceByRepoTagByRev',
    },
  })
  .delete('/api/spaces/:namespace/:repo/tag/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoTagByRevParams,
    detail: {
      tags: ['spaces'],
      summary: 'Delete a tag',
      operationId: 'deleteApiSpacesByNamespaceByRepoTagByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/tag/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoTagByRevParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoTagByRevBody,
    detail: {
      tags: ['datasets'],
      summary: 'Create tag',
      operationId: 'postApiDatasetsByNamespaceByRepoTagByRev',
    },
  })
  .delete('/api/datasets/:namespace/:repo/tag/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiDatasetsByNamespaceByRepoTagByRevParams,
    detail: {
      tags: ['datasets'],
      summary: 'Delete a tag',
      operationId: 'deleteApiDatasetsByNamespaceByRepoTagByRev',
    },
  })
  .post('/api/models/:namespace/:repo/branch/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoBranchByRevParams,
    body: ApiModel.postApiModelsByNamespaceByRepoBranchByRevBody,
    detail: {
      tags: ['models'],
      summary: 'Create branch',
      operationId: 'postApiModelsByNamespaceByRepoBranchByRev',
    },
  })
  .delete('/api/models/:namespace/:repo/branch/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiModelsByNamespaceByRepoBranchByRevParams,
    detail: {
      tags: ['models'],
      summary: 'Delete a branch',
      operationId: 'deleteApiModelsByNamespaceByRepoBranchByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/branch/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoBranchByRevParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoBranchByRevBody,
    detail: {
      tags: ['spaces'],
      summary: 'Create branch',
      operationId: 'postApiSpacesByNamespaceByRepoBranchByRev',
    },
  })
  .delete('/api/spaces/:namespace/:repo/branch/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoBranchByRevParams,
    detail: {
      tags: ['spaces'],
      summary: 'Delete a branch',
      operationId: 'deleteApiSpacesByNamespaceByRepoBranchByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/branch/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoBranchByRevParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoBranchByRevBody,
    detail: {
      tags: ['datasets'],
      summary: 'Create branch',
      operationId: 'postApiDatasetsByNamespaceByRepoBranchByRev',
    },
  })
  .delete('/api/datasets/:namespace/:repo/branch/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiDatasetsByNamespaceByRepoBranchByRevParams,
    detail: {
      tags: ['datasets'],
      summary: 'Delete a branch',
      operationId: 'deleteApiDatasetsByNamespaceByRepoBranchByRev',
    },
  })
  .get('/api/models/:namespace/:repo/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoResourceGroupParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get resource group',
      operationId: 'getApiModelsByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/models/:namespace/:repo/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoResourceGroupParams,
    body: ApiModel.postApiModelsByNamespaceByRepoResourceGroupBody,
    response: { 200: ApiModel.postApiModelsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Assign resource group',
      description:
        'Assign, move, or unassign an organization-owned repository to a resource group. Pass null to unassign. User-owned repositories are not eligible.',
      operationId: 'postApiModelsByNamespaceByRepoResourceGroup',
    },
  })
  .get('/api/spaces/:namespace/:repo/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoResourceGroupParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get resource group',
      operationId: 'getApiSpacesByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/spaces/:namespace/:repo/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoResourceGroupParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoResourceGroupBody,
    response: { 200: ApiModel.postApiSpacesByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Assign resource group',
      description:
        'Assign, move, or unassign an organization-owned repository to a resource group. Pass null to unassign. User-owned repositories are not eligible.',
      operationId: 'postApiSpacesByNamespaceByRepoResourceGroup',
    },
  })
  .get('/api/datasets/:namespace/:repo/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoResourceGroupParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get resource group',
      operationId: 'getApiDatasetsByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/datasets/:namespace/:repo/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoResourceGroupParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoResourceGroupBody,
    response: { 200: ApiModel.postApiDatasetsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Assign resource group',
      description:
        'Assign, move, or unassign an organization-owned repository to a resource group. Pass null to unassign. User-owned repositories are not eligible.',
      operationId: 'postApiDatasetsByNamespaceByRepoResourceGroup',
    },
  })
  .get('/api/buckets/:namespace/:repo/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoResourceGroupParams,
    response: { 200: ApiModel.getApiBucketsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Get resource group',
      operationId: 'getApiBucketsByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/buckets/:namespace/:repo/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBucketsByNamespaceByRepoResourceGroupParams,
    body: ApiModel.postApiBucketsByNamespaceByRepoResourceGroupBody,
    response: { 200: ApiModel.postApiBucketsByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Assign resource group',
      description:
        'Assign, move, or unassign an organization-owned repository to a resource group. Pass null to unassign. User-owned repositories are not eligible.',
      operationId: 'postApiBucketsByNamespaceByRepoResourceGroup',
    },
  })
  .get('/api/containers/:namespace/:repo/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceByRepoResourceGroupParams,
    response: { 200: ApiModel.getApiContainersByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Get resource group',
      operationId: 'getApiContainersByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/containers/:namespace/:repo/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiContainersByNamespaceByRepoResourceGroupParams,
    body: ApiModel.postApiContainersByNamespaceByRepoResourceGroupBody,
    response: { 200: ApiModel.postApiContainersByNamespaceByRepoResourceGroupResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Assign resource group',
      description:
        'Assign, move, or unassign an organization-owned repository to a resource group. Pass null to unassign. User-owned repositories are not eligible.',
      operationId: 'postApiContainersByNamespaceByRepoResourceGroup',
    },
  })
  .post('/api/models/:namespace/:repo/super-squash/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoSuperSquashByRevParams,
    body: ApiModel.postApiModelsByNamespaceByRepoSuperSquashByRevBody,
    response: { 200: ApiModel.postApiModelsByNamespaceByRepoSuperSquashByRevResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Squash ref',
      description:
        'Squash all commits in the current ref into a single commit with the given message. Action is irreversible.',
      operationId: 'postApiModelsByNamespaceByRepoSuperSquashByRev',
    },
  })
  .post('/api/datasets/:namespace/:repo/super-squash/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoSuperSquashByRevParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoSuperSquashByRevBody,
    response: { 200: ApiModel.postApiDatasetsByNamespaceByRepoSuperSquashByRevResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Squash ref',
      description:
        'Squash all commits in the current ref into a single commit with the given message. Action is irreversible.',
      operationId: 'postApiDatasetsByNamespaceByRepoSuperSquashByRev',
    },
  })
  .post('/api/spaces/:namespace/:repo/super-squash/:rev', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoSuperSquashByRevParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoSuperSquashByRevBody,
    response: { 200: ApiModel.postApiSpacesByNamespaceByRepoSuperSquashByRevResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Squash ref',
      description:
        'Squash all commits in the current ref into a single commit with the given message. Action is irreversible.',
      operationId: 'postApiSpacesByNamespaceByRepoSuperSquashByRev',
    },
  })
  .put('/api/models/:namespace/:repo/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiModelsByNamespaceByRepoSettingsParams,
    body: ApiModel.putApiModelsByNamespaceByRepoSettingsBody,
    response: { 200: ApiModel.putApiModelsByNamespaceByRepoSettingsResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Update repo settings',
      description: 'Update the settings of a repo',
      operationId: 'putApiModelsByNamespaceByRepoSettings',
    },
  })
  .put('/api/spaces/:namespace/:repo/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiSpacesByNamespaceByRepoSettingsParams,
    body: ApiModel.putApiSpacesByNamespaceByRepoSettingsBody,
    response: { 200: ApiModel.putApiSpacesByNamespaceByRepoSettingsResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Update repo settings',
      description: 'Update the settings of a repo',
      operationId: 'putApiSpacesByNamespaceByRepoSettings',
    },
  })
  .put('/api/datasets/:namespace/:repo/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiDatasetsByNamespaceByRepoSettingsParams,
    body: ApiModel.putApiDatasetsByNamespaceByRepoSettingsBody,
    response: { 200: ApiModel.putApiDatasetsByNamespaceByRepoSettingsResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Update repo settings',
      description: 'Update the settings of a repo',
      operationId: 'putApiDatasetsByNamespaceByRepoSettings',
    },
  })
  .get('/api/:repoType/:namespace/:repo/settings/trusted-publishers', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersParams,
    response: {
      200: ApiModel.getApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersResponse200,
    },
    detail: {
      tags: ['repos'],
      summary: 'Repo trusted publishers',
      description:
        'List the [trusted publishers](https://huggingface.co/docs/hub/trusted-publishers) of a repo.',
      operationId: 'getApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishers',
    },
  })
  .post('/api/:repoType/:namespace/:repo/settings/trusted-publishers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersBody,
    response: {
      200: ApiModel.postApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersResponse200,
    },
    detail: {
      tags: ['repos'],
      summary: 'Repo trusted publisher',
      description:
        'Let OIDC tokens matching the issuer and claims exchange for a short-lived token on the repo. Requires write access to the repo.',
      operationId: 'postApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishers',
    },
  })
  .delete(
    '/api/:repoType/:namespace/:repo/settings/trusted-publishers/:publisherId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.deleteApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersByPublisherIdParams,
      detail: {
        tags: ['repos'],
        summary: 'Repo trusted publisher',
        operationId: 'deleteApiByRepoTypeByNamespaceByRepoSettingsTrustedPublishersByPublisherId',
      },
    },
  )
  .get('/api/models/:namespace/:repo/tree/:rev/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoTreeByRevByPathParams,
    query: ApiModel.getApiModelsByNamespaceByRepoTreeByRevByPathQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoTreeByRevByPathResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List folder content',
      description: 'List the content of a repository tree, with pagination support.',
      operationId: 'getApiModelsByNamespaceByRepoTreeByRevByPath',
    },
  })
  .get('/api/spaces/:namespace/:repo/tree/:rev/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoTreeByRevByPathParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoTreeByRevByPathQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoTreeByRevByPathResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List folder content',
      description: 'List the content of a repository tree, with pagination support.',
      operationId: 'getApiSpacesByNamespaceByRepoTreeByRevByPath',
    },
  })
  .get('/api/datasets/:namespace/:repo/tree/:rev/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoTreeByRevByPathParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoTreeByRevByPathQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoTreeByRevByPathResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List folder content',
      description: 'List the content of a repository tree, with pagination support.',
      operationId: 'getApiDatasetsByNamespaceByRepoTreeByRevByPath',
    },
  })
  .get('/api/models/:namespace/:repo/notebook/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoNotebookByRevByPathParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoNotebookByRevByPathResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get notebook URL',
      description: 'Get a jupyter notebook URL for the requested file',
      operationId: 'getApiModelsByNamespaceByRepoNotebookByRevByPath',
    },
  })
  .get('/api/datasets/:namespace/:repo/notebook/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoNotebookByRevByPathParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoNotebookByRevByPathResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get notebook URL',
      description: 'Get a jupyter notebook URL for the requested file',
      operationId: 'getApiDatasetsByNamespaceByRepoNotebookByRevByPath',
    },
  })
  .get('/api/spaces/:namespace/:repo/notebook/:rev/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoNotebookByRevByPathParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoNotebookByRevByPathResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get notebook URL',
      description: 'Get a jupyter notebook URL for the requested file',
      operationId: 'getApiSpacesByNamespaceByRepoNotebookByRevByPath',
    },
  })
  .get('/api/models/:namespace/:repo/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoScanParams,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoScanResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get security status',
      description: 'Get the security status of a repo',
      operationId: 'getApiModelsByNamespaceByRepoScan',
    },
  })
  .get('/api/datasets/:namespace/:repo/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoScanParams,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoScanResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get security status',
      description: 'Get the security status of a repo',
      operationId: 'getApiDatasetsByNamespaceByRepoScan',
    },
  })
  .get('/api/spaces/:namespace/:repo/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoScanParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoScanResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get security status',
      description: 'Get the security status of a repo',
      operationId: 'getApiSpacesByNamespaceByRepoScan',
    },
  })
  .get('/api/kernels/:namespace/:repo/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKernelsByNamespaceByRepoScanParams,
    response: { 200: ApiModel.getApiKernelsByNamespaceByRepoScanResponse200 },
    detail: {
      tags: ['kernels'],
      summary: 'Get security status',
      description: 'Get the security status of a repo',
      operationId: 'getApiKernelsByNamespaceByRepoScan',
    },
  })
  .get('/api/:repoType/:namespace/:repo/discussions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsParams,
    query: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsQuery,
    response: { 200: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'List discussions',
      description: 'Get discussions for a repo',
      operationId: 'getApiByRepoTypeByNamespaceByRepoDiscussions',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsBody,
    response: { 200: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'Create discussion',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussions',
    },
  })
  .get('/api/:repoType/:namespace/:repo/discussions/:num', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsByNumParams,
    response: { 200: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsByNumResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'Get discussion details',
      operationId: 'getApiByRepoTypeByNamespaceByRepoDiscussionsByNum',
    },
  })
  .delete('/api/:repoType/:namespace/:repo/discussions/:num', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiByRepoTypeByNamespaceByRepoDiscussionsByNumParams,
    detail: {
      tags: ['discussions'],
      summary: 'Delete a discussion',
      operationId: 'deleteApiByRepoTypeByNamespaceByRepoDiscussionsByNum',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentBody,
    response: {
      201: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentResponse201,
    },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumComment',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumStatusParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumStatusBody,
    response: { 200: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumStatusResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'Change status',
      description: 'Change the status of a discussion',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumStatus',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/title', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumTitleParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumTitleBody,
    response: { 200: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumTitleResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'Change title',
      description: 'Change the title of a discussion',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumTitle',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/pin', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumPinParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumPinBody,
    detail: {
      tags: ['discussions'],
      summary: 'Pin a discussion',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumPin',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumMergeParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumMergeBody,
    detail: {
      tags: ['discussions'],
      summary: 'Merge pull request',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumMerge',
    },
  })
  .delete('/api/:repoType/:namespace/:repo/discussions/:num/ref', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiByRepoTypeByNamespaceByRepoDiscussionsByNumRefParams,
    detail: {
      tags: ['discussions'],
      summary: 'Delete PR ref',
      description:
        'Deletes the git ref for a closed/merged pull request to free up storage. LFS files unique to this PR will be garbage collected. The PR page and diff will still be viewable using stored commit data.',
      operationId: 'deleteApiByRepoTypeByNamespaceByRepoDiscussionsByNumRef',
    },
  })
  .get('/api/:repoType/:namespace/:repo/discussions/:num/storage', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsByNumStorageParams,
    response: { 200: ApiModel.getApiByRepoTypeByNamespaceByRepoDiscussionsByNumStorageResponse200 },
    detail: {
      tags: ['discussions'],
      summary: 'PR storage estimate',
      description:
        'Estimates the LFS storage used by a PR that could be freed if the ref is deleted.',
      operationId: 'getApiByRepoTypeByNamespaceByRepoDiscussionsByNumStorage',
    },
  })
  .post('/api/:repoType/:namespace/:repo/discussions/:num/ignore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumIgnoreParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumIgnoreBody,
    detail: {
      tags: ['discussions'],
      summary: 'Toggle ignore discussion',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumIgnore',
    },
  })
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/edit',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdEditParams,
      body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdEditBody,
      detail: {
        tags: ['discussions'],
        summary: 'Update a comment',
        operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdEdit',
      },
    },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/hide',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdHideParams,
      body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdHideBody,
      detail: {
        tags: ['discussions'],
        summary: 'Hide comment',
        operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdHide',
      },
    },
  )
  .post(
    '/api/:repoType/:namespace/:repo/discussions/:num/comment/:commentId/reaction',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdReactionParams,
      body: ApiModel.postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdReactionBody,
      detail: {
        tags: ['discussions'],
        summary: 'React to comment',
        operationId: 'postApiByRepoTypeByNamespaceByRepoDiscussionsByNumCommentByCommentIdReaction',
      },
    },
  )
  .get('/api/kernels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiKernelsQuery,
    response: { 200: ApiModel.getApiKernelsResponse200 },
    detail: {
      tags: ['kernels'],
      summary: 'List kernels',
      description: 'List kernels with optional filtering, sorting, and pagination',
      operationId: 'getApiKernels',
    },
  })
  .get('/api/kernels/:namespace/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKernelsByNamespaceByRepoParams,
    response: { 200: ApiModel.getApiKernelsByNamespaceByRepoResponse200 },
    detail: {
      tags: ['kernels'],
      summary: 'Get kernel',
      operationId: 'getApiKernelsByNamespaceByRepo',
    },
  })
  .get('/api/kernels/:namespace/:repo/revision/:rev', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiKernelsByNamespaceByRepoRevisionByRevParams,
    response: { 200: ApiModel.getApiKernelsByNamespaceByRepoRevisionByRevResponse200 },
    detail: {
      tags: ['kernels'],
      summary: 'Get kernel',
      operationId: 'getApiKernelsByNamespaceByRepoRevisionByRev',
    },
  })
  .post('/api/kernels/access-request/approve', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiKernelsAccessRequestApproveBody,
    detail: {
      tags: ['kernels'],
      summary: 'Approve kernel access',
      operationId: 'postApiKernelsAccessRequestApprove',
    },
  })
  .get('/api/datasets/:namespace/:repo/leaderboard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoLeaderboardParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoLeaderboardQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoLeaderboardResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get dataset leaderboard',
      description: 'Returns the evaluation results ranked by score for a dataset/task',
      operationId: 'getApiDatasetsByNamespaceByRepoLeaderboard',
    },
  })
  .get('/api/models/:namespace/:repo/jwt', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoJwtParams,
    query: ApiModel.getApiModelsByNamespaceByRepoJwtQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoJwtResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Generate JWT',
      description:
        'Generate a JWT token for accessing a repository. Supports optional write access for spaces in dev mode, custom expiration, and encryption.',
      operationId: 'getApiModelsByNamespaceByRepoJwt',
    },
  })
  .get('/api/spaces/:namespace/:repo/jwt', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoJwtParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoJwtQuery,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoJwtResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Generate JWT',
      description:
        'Generate a JWT token for accessing a repository. Supports optional write access for spaces in dev mode, custom expiration, and encryption.',
      operationId: 'getApiSpacesByNamespaceByRepoJwt',
    },
  })
  .get('/api/datasets/:namespace/:repo/jwt', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoJwtParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoJwtQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoJwtResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Generate JWT',
      description:
        'Generate a JWT token for accessing a repository. Supports optional write access for spaces in dev mode, custom expiration, and encryption.',
      operationId: 'getApiDatasetsByNamespaceByRepoJwt',
    },
  })
  .get('/api/agent-harnesses', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiAgentHarnessesResponse200 },
    detail: {
      tags: ['agents'],
      summary: 'Get agent harnesses',
      description:
        'Get the registry of AI agents / harnesses known to the Hub, along with the standard environment variables used to detect them. Clients use this registry to identify which agent they are running in when reporting Hub activity.',
      operationId: 'getApiAgentHarnesses',
    },
  })
  .get('/api/models-tags-by-type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiModelsTagsByTypeQuery,
    response: { 200: ApiModel.getApiModelsTagsByTypeResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Get model tags',
      description:
        'Get all possible tags used for models, grouped by tag type. Optionally restrict to only one tag type',
      operationId: 'getApiModelsTagsByType',
    },
  })
  .get('/api/datasets-tags-by-type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDatasetsTagsByTypeQuery,
    response: { 200: ApiModel.getApiDatasetsTagsByTypeResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Get dataset tags',
      description:
        'Get all possible tags used for datasets, grouped by tag type. Optionally restrict to only one tag type',
      operationId: 'getApiDatasetsTagsByType',
    },
  })
  .get('/api/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiTrendingQuery,
    response: { 200: ApiModel.getApiTrendingResponse200 },
    detail: {
      tags: ['models', 'spaces', 'datasets'],
      summary: 'Get trending',
      description: 'Get the trending repositories',
      operationId: 'getApiTrending',
    },
  })
  .get('/api/quicksearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiQuicksearchQuery,
    response: { 200: ApiModel.getApiQuicksearchResponse200 },
    detail: {
      tags: ['repo-search'],
      summary: 'Quick search',
      description:
        'Quick search for models, datasets, spaces, orgs, users, papers, collections, and buckets',
      operationId: 'getApiQuicksearch',
    },
  })
  .post('/api/quicksearch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiQuicksearchQuery,
    body: ApiModel.postApiQuicksearchBody,
    response: { 200: ApiModel.postApiQuicksearchResponse200 },
    detail: {
      tags: ['repo-search'],
      summary: 'Quick search',
      description:
        'Quick search for models, datasets, spaces, orgs, users, papers, collections, and buckets',
      operationId: 'postApiQuicksearch',
    },
  })
  .get('/api/search/full-text', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSearchFullTextQuery,
    detail: {
      tags: ['repo-search'],
      summary: 'Full-text search',
      operationId: 'getApiSearchFullText',
    },
  })
  .get('/api/spaces/hardware', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSpacesHardwareResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List space hardware',
      description: 'Get available space hardware',
      operationId: 'getApiSpacesHardware',
    },
  })
  .get('/api/spaces/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSpacesTemplatesResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List Space templates',
      description:
        'Returns the catalog of official Space templates. The `repoId` of a template can be passed as `template` when creating a Space through the create-repo endpoint.',
      operationId: 'getApiSpacesTemplates',
    },
  })
  .get('/api/spaces/zero-gpu/quota', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiSpacesZeroGpuQuotaResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'Get ZeroGPU quota',
      description: "Get the authenticated user's current ZeroGPU quota usage and limits",
      operationId: 'getApiSpacesZeroGpuQuota',
    },
  })
  .get('/api/spaces/:namespace/:repo/secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoSecretsParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoSecretsResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List secrets',
      description: "List a Space's secret keys. Values are never returned.",
      operationId: 'getApiSpacesByNamespaceByRepoSecrets',
    },
  })
  .post('/api/spaces/:namespace/:repo/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoSecretsParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoSecretsBody,
    detail: {
      tags: ['spaces'],
      summary: 'Upsert secret',
      description: "Upsert Spaces's secret",
      operationId: 'postApiSpacesByNamespaceByRepoSecrets',
    },
  })
  .delete('/api/spaces/:namespace/:repo/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoSecretsParams,
    body: ApiModel.deleteApiSpacesByNamespaceByRepoSecretsBody,
    detail: {
      tags: ['spaces'],
      summary: 'Delete secret',
      description: "Delete Spaces's secret",
      operationId: 'deleteApiSpacesByNamespaceByRepoSecrets',
    },
  })
  .get('/api/spaces/:namespace/:repo/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoVariablesParams,
    response: { 200: ApiModel.getApiSpacesByNamespaceByRepoVariablesResponse200 },
    detail: {
      tags: ['spaces'],
      summary: 'List variables',
      description: "List a Space's variables with their values.",
      operationId: 'getApiSpacesByNamespaceByRepoVariables',
    },
  })
  .post('/api/spaces/:namespace/:repo/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoVariablesParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoVariablesBody,
    detail: {
      tags: ['spaces'],
      summary: 'Upsert variable',
      description: "Upsert Spaces's variable",
      operationId: 'postApiSpacesByNamespaceByRepoVariables',
    },
  })
  .delete('/api/spaces/:namespace/:repo/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoVariablesParams,
    body: ApiModel.deleteApiSpacesByNamespaceByRepoVariablesBody,
    detail: {
      tags: ['spaces'],
      summary: 'Delete variable',
      description: "Delete Spaces's variable",
      operationId: 'deleteApiSpacesByNamespaceByRepoVariables',
    },
  })
  .post('/api/:repoType/:namespace/:repo/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoDuplicateParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoDuplicateBody,
    response: { 200: ApiModel.postApiByRepoTypeByNamespaceByRepoDuplicateResponse200 },
    detail: {
      tags: ['repos'],
      summary: 'Duplicate a repository',
      operationId: 'postApiByRepoTypeByNamespaceByRepoDuplicate',
    },
  })
  .get('/api/:repoType/:namespace/:repo/duplicate/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByRepoTypeByNamespaceByRepoDuplicateStatusParams,
    response: { 200: ApiModel.getApiByRepoTypeByNamespaceByRepoDuplicateStatusResponse200 },
    detail: {
      tags: ['repos'],
      summary: 'Duplication status',
      operationId: 'getApiByRepoTypeByNamespaceByRepoDuplicateStatus',
    },
  })
  .post('/api/repos/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiReposCreateBody,
    response: {
      200: ApiModel.postApiReposCreateResponse200,
      409: ApiModel.postApiReposCreateResponse409,
    },
    detail: { tags: ['repos'], summary: 'Create repository', operationId: 'postApiReposCreate' },
  })
  .post('/api/repos/move', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiReposMoveBody,
    detail: {
      tags: ['repos'],
      summary: 'Move repo',
      description: 'Move or rename a repo',
      operationId: 'postApiReposMove',
    },
  })
  .delete('/api/:repoType/:namespace/:repo/sql-console/embed/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdParams,
    response: { 204: ApiModel.deleteApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdResponse204 },
    detail: {
      tags: ['sql-console'],
      summary: 'Delete embed',
      description: 'Delete SQL Console embed',
      operationId: 'deleteApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedById',
    },
  })
  .patch('/api/:repoType/:namespace/:repo/sql-console/embed/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdParams,
    body: ApiModel.patchApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdBody,
    response: { 200: ApiModel.patchApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdResponse200 },
    detail: {
      tags: ['sql-console'],
      summary: 'Update embed',
      description: 'Update SQL Console embed',
      operationId: 'patchApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedById',
    },
  })
  .post('/api/:repoType/:namespace/:repo/sql-console/embed/:id/hide', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdHideParams,
    response: {
      204: ApiModel.postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdHideResponse204,
    },
    detail: {
      tags: ['sql-console'],
      summary: 'Hide embed',
      description:
        "Hide a SQL Console embed from the dataset's community queries. Requires write access to the dataset.",
      operationId: 'postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedByIdHide',
    },
  })
  .post('/api/:repoType/:namespace/:repo/sql-console/embed', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedParams,
    body: ApiModel.postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedBody,
    response: { 200: ApiModel.postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbedResponse200 },
    detail: {
      tags: ['sql-console'],
      summary: 'Create embed',
      description: 'Create SQL Console embed',
      operationId: 'postApiByRepoTypeByNamespaceByRepoSqlConsoleEmbed',
    },
  })
  .get('/api/resolve-cache/spaces/:namespace/:repo/:rev/:path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathParams,
    headers: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathHeaders,
    response: {
      200: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathResponse200,
      302: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathResponse302,
      304: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathResponse304,
      307: ApiModel.getApiResolveCacheSpacesByNamespaceByRepoByRevByPathResponse307,
    },
    detail: {
      tags: ['spaces'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getApiResolveCacheSpacesByNamespaceByRepoByRevByPath',
    },
  })
  .get('/api/resolve-cache/datasets/:namespace/:repo/:rev/:path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathParams,
    headers: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathHeaders,
    response: {
      200: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathResponse200,
      302: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathResponse302,
      304: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathResponse304,
      307: ApiModel.getApiResolveCacheDatasetsByNamespaceByRepoByRevByPathResponse307,
    },
    detail: {
      tags: ['datasets'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getApiResolveCacheDatasetsByNamespaceByRepoByRevByPath',
    },
  })
  .get('/api/resolve-cache/models/:namespace/:repo/:rev/:path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathParams,
    headers: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathHeaders,
    response: {
      200: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathResponse200,
      302: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathResponse302,
      304: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathResponse304,
      307: ApiModel.getApiResolveCacheModelsByNamespaceByRepoByRevByPathResponse307,
    },
    detail: {
      tags: ['models'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getApiResolveCacheModelsByNamespaceByRepoByRevByPath',
    },
  })
  .post('/api/models/:namespace/:repo/user-access-request/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestCancelParams,
    detail: {
      tags: ['models'],
      summary: 'Cancel access request',
      description: "Cancel the current user's access request to a gated repository",
      operationId: 'postApiModelsByNamespaceByRepoUserAccessRequestCancel',
    },
  })
  .post('/api/datasets/:namespace/:repo/user-access-request/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestCancelParams,
    detail: {
      tags: ['datasets'],
      summary: 'Cancel access request',
      description: "Cancel the current user's access request to a gated repository",
      operationId: 'postApiDatasetsByNamespaceByRepoUserAccessRequestCancel',
    },
  })
  .get('/api/models/:namespace/:repo/user-access-request/:status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiModelsByNamespaceByRepoUserAccessRequestByStatusParams,
    query: ApiModel.getApiModelsByNamespaceByRepoUserAccessRequestByStatusQuery,
    response: { 200: ApiModel.getApiModelsByNamespaceByRepoUserAccessRequestByStatusResponse200 },
    detail: {
      tags: ['models'],
      summary: 'List access requests',
      description: 'List access requests for a gated repository',
      operationId: 'getApiModelsByNamespaceByRepoUserAccessRequestByStatus',
    },
  })
  .get('/api/datasets/:namespace/:repo/user-access-request/:status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDatasetsByNamespaceByRepoUserAccessRequestByStatusParams,
    query: ApiModel.getApiDatasetsByNamespaceByRepoUserAccessRequestByStatusQuery,
    response: { 200: ApiModel.getApiDatasetsByNamespaceByRepoUserAccessRequestByStatusResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'List access requests',
      description: 'List access requests for a gated repository',
      operationId: 'getApiDatasetsByNamespaceByRepoUserAccessRequestByStatus',
    },
  })
  .post('/api/models/:namespace/:repo/user-access-request/handle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestHandleParams,
    body: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestHandleBody,
    detail: {
      tags: ['models'],
      summary: 'Handle access request',
      description: "Handle a user's access request to a gated repository",
      operationId: 'postApiModelsByNamespaceByRepoUserAccessRequestHandle',
    },
  })
  .post('/api/datasets/:namespace/:repo/user-access-request/handle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestHandleParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestHandleBody,
    detail: {
      tags: ['datasets'],
      summary: 'Handle access request',
      description: "Handle a user's access request to a gated repository",
      operationId: 'postApiDatasetsByNamespaceByRepoUserAccessRequestHandle',
    },
  })
  .post('/api/models/:namespace/:repo/user-access-request/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestBatchParams,
    body: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestBatchBody,
    response: { 200: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestBatchResponse200 },
    detail: {
      tags: ['models'],
      summary: 'Batch access requests',
      description:
        'Accept, reject, reset or set back to pending up to 100 access requests for a single gated repository in one call. The same `status` (and optional `rejectionReason` or `resetReason`) is applied to every request in the list.',
      operationId: 'postApiModelsByNamespaceByRepoUserAccessRequestBatch',
    },
  })
  .post('/api/datasets/:namespace/:repo/user-access-request/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestBatchParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestBatchBody,
    response: { 200: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestBatchResponse200 },
    detail: {
      tags: ['datasets'],
      summary: 'Batch access requests',
      description:
        'Accept, reject, reset or set back to pending up to 100 access requests for a single gated repository in one call. The same `status` (and optional `rejectionReason` or `resetReason`) is applied to every request in the list.',
      operationId: 'postApiDatasetsByNamespaceByRepoUserAccessRequestBatch',
    },
  })
  .post('/api/models/:namespace/:repo/user-access-request/grant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestGrantParams,
    body: ApiModel.postApiModelsByNamespaceByRepoUserAccessRequestGrantBody,
    detail: {
      tags: ['models'],
      summary: 'Grant access',
      description: 'Grant access to a user for a gated repository.',
      operationId: 'postApiModelsByNamespaceByRepoUserAccessRequestGrant',
    },
  })
  .post('/api/datasets/:namespace/:repo/user-access-request/grant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestGrantParams,
    body: ApiModel.postApiDatasetsByNamespaceByRepoUserAccessRequestGrantBody,
    detail: {
      tags: ['datasets'],
      summary: 'Grant access',
      description: 'Grant access to a user for a gated repository.',
      operationId: 'postApiDatasetsByNamespaceByRepoUserAccessRequestGrant',
    },
  })
  .put('/api/spaces/:namespace/:repo/volumes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiSpacesByNamespaceByRepoVolumesParams,
    body: ApiModel.putApiSpacesByNamespaceByRepoVolumesBody,
    detail: {
      tags: ['spaces'],
      summary: 'Set Space volumes',
      operationId: 'putApiSpacesByNamespaceByRepoVolumes',
    },
  })
  .delete('/api/spaces/:namespace/:repo/volumes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiSpacesByNamespaceByRepoVolumesParams,
    detail: {
      tags: ['spaces'],
      summary: 'Delete Space volumes',
      operationId: 'deleteApiSpacesByNamespaceByRepoVolumes',
    },
  })
  .post('/api/spaces/:namespace/:repo/hardware', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoHardwareParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoHardwareBody,
    detail: {
      tags: ['spaces'],
      summary: 'Update hardware flavor',
      operationId: 'postApiSpacesByNamespaceByRepoHardware',
    },
  })
  .post('/api/spaces/:namespace/:repo/sleeptime', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoSleeptimeParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoSleeptimeBody,
    detail: {
      tags: ['spaces'],
      summary: 'Set sleep time',
      operationId: 'postApiSpacesByNamespaceByRepoSleeptime',
    },
  })
  .get('/api/spaces/:namespace/:repo/logs/:logType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoLogsByLogTypeParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoLogsByLogTypeQuery,
    detail: {
      tags: ['spaces'],
      summary: 'Stream logs',
      description: 'Get logs for a specific Space in a streaming fashion, with SSE protocol',
      operationId: 'getApiSpacesByNamespaceByRepoLogsByLogType',
    },
  })
  .get('/api/spaces/:namespace/:repo/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoEventsParams,
    query: ApiModel.getApiSpacesByNamespaceByRepoEventsQuery,
    detail: {
      tags: ['spaces'],
      summary: 'Stream events',
      description:
        'Get status updates for a specific Space in a streaming fashion, with SSE protocol',
      operationId: 'getApiSpacesByNamespaceByRepoEvents',
    },
  })
  .get('/api/spaces/:namespace/:repo/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpacesByNamespaceByRepoMetricsParams,
    detail: {
      tags: ['spaces'],
      summary: 'Stream metrics',
      description:
        'Get live metrics for a specific Space in a streaming fashion, with SSE protocol, such as current Zero-GPU usage',
      operationId: 'getApiSpacesByNamespaceByRepoMetrics',
    },
  })
  .post('/api/spaces/:namespace/:repo/dev-mode', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoDevModeParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoDevModeBody,
    detail: {
      tags: ['spaces'],
      summary: 'Toggle dev mode',
      operationId: 'postApiSpacesByNamespaceByRepoDevMode',
    },
  })
  .post('/api/spaces/:namespace/:repo/custom-domain', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiSpacesByNamespaceByRepoCustomDomainParams,
    body: ApiModel.postApiSpacesByNamespaceByRepoCustomDomainBody,
    detail: {
      tags: ['spaces'],
      summary: 'Set custom domain',
      operationId: 'postApiSpacesByNamespaceByRepoCustomDomain',
    },
  })
  .get('/api/spaces/semantic-search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSpacesSemanticSearchQuery,
    detail: {
      tags: ['spaces'],
      summary: 'Semantic search',
      operationId: 'getApiSpacesSemanticSearch',
    },
  })
  .get('/api/spaces/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSpacesFeaturedQuery,
    detail: { tags: ['spaces'], summary: 'Featured spaces', operationId: 'getApiSpacesFeatured' },
  })
  .get('/api/daily_papers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiDaily_papersQuery,
    response: { 200: ApiModel.getApiDaily_papersResponse200 },
    detail: { tags: ['papers'], summary: 'Get Daily Papers', operationId: 'getApiDaily_papers' },
  })
  .get('/api/papers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPapersQuery,
    response: { 200: ApiModel.getApiPapersResponse200 },
    detail: {
      tags: ['papers'],
      summary: 'List papers',
      description: 'List arXiv papers sorted by published date',
      operationId: 'getApiPapers',
    },
  })
  .get('/api/papers/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiPapersSearchQuery,
    detail: {
      tags: ['papers'],
      summary: 'Search papers',
      description: 'Perform a hybrid semantic / full-text-search on papers',
      operationId: 'getApiPapersSearch',
    },
  })
  .post('/api/papers/index', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiPapersIndexBody,
    response: { 200: ApiModel.postApiPapersIndexResponse200 },
    detail: {
      tags: ['papers'],
      summary: 'Index a paper',
      description:
        'Index a paper from arXiv by its ID. If the paper is already indexed, only its authors can re-index it.',
      operationId: 'postApiPapersIndex',
    },
  })
  .get('/api/papers/:paperId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiPapersByPaperIdParams,
    query: ApiModel.getApiPapersByPaperIdQuery,
    response: { 200: ApiModel.getApiPapersByPaperIdResponse200 },
    detail: { tags: ['papers'], summary: 'Get a paper', operationId: 'getApiPapersByPaperId' },
  })
  .post('/api/papers/:paperId/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdCommentParams,
    body: ApiModel.postApiPapersByPaperIdCommentBody,
    response: { 201: ApiModel.postApiPapersByPaperIdCommentResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiPapersByPaperIdComment',
    },
  })
  .post('/api/papers/:paperId/comment/:commentId/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdCommentByCommentIdReplyParams,
    body: ApiModel.postApiPapersByPaperIdCommentByCommentIdReplyBody,
    response: { 201: ApiModel.postApiPapersByPaperIdCommentByCommentIdReplyResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiPapersByPaperIdCommentByCommentIdReply',
    },
  })
  .post('/api/papers/:paperId/comment/:commentId/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdCommentByCommentIdEditParams,
    body: ApiModel.postApiPapersByPaperIdCommentByCommentIdEditBody,
    detail: {
      tags: ['discussions'],
      summary: 'Update a comment',
      operationId: 'postApiPapersByPaperIdCommentByCommentIdEdit',
    },
  })
  .post('/api/papers/:paperId/comment/:commentId/hide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdCommentByCommentIdHideParams,
    body: ApiModel.postApiPapersByPaperIdCommentByCommentIdHideBody,
    detail: {
      tags: ['discussions'],
      summary: 'Hide comment',
      operationId: 'postApiPapersByPaperIdCommentByCommentIdHide',
    },
  })
  .post('/api/papers/:paperId/comment/:commentId/reaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdCommentByCommentIdReactionParams,
    body: ApiModel.postApiPapersByPaperIdCommentByCommentIdReactionBody,
    detail: {
      tags: ['discussions'],
      summary: 'React to comment',
      operationId: 'postApiPapersByPaperIdCommentByCommentIdReaction',
    },
  })
  .post('/api/papers/:paperId/links', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdLinksParams,
    body: ApiModel.postApiPapersByPaperIdLinksBody,
    response: { 200: ApiModel.postApiPapersByPaperIdLinksResponse200 },
    detail: {
      tags: ['papers'],
      summary: 'Update paper links',
      description:
        'Update the project page, GitHub repository, or submitting organization for a paper. Requires the requester to be the paper author, the Daily Papers submitter, or a papers admin.',
      operationId: 'postApiPapersByPaperIdLinks',
    },
  })
  .post('/api/papers/:paperId/media', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPapersByPaperIdMediaParams,
    body: ApiModel.postApiPapersByPaperIdMediaBody,
    response: { 200: ApiModel.postApiPapersByPaperIdMediaResponse200 },
    detail: {
      tags: ['papers'],
      summary: 'Update paper media',
      description:
        'Replace the media shown on a Daily Papers submission. Requires the requester to be the paper author, the Daily Papers submitter, or a papers admin.',
      operationId: 'postApiPapersByPaperIdMedia',
    },
  })
  .delete('/api/posts/:username/:postSlug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiPostsByUsernameByPostSlugParams,
    detail: {
      tags: ['discussions'],
      summary: 'Delete a discussion',
      operationId: 'deleteApiPostsByUsernameByPostSlug',
    },
  })
  .post('/api/posts/:username/:postSlug/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPostsByUsernameByPostSlugCommentParams,
    body: ApiModel.postApiPostsByUsernameByPostSlugCommentBody,
    response: { 201: ApiModel.postApiPostsByUsernameByPostSlugCommentResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiPostsByUsernameByPostSlugComment',
    },
  })
  .post('/api/posts/:username/:postSlug/comment/:commentId/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdReplyParams,
    body: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdReplyBody,
    response: { 201: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdReplyResponse201 },
    detail: {
      tags: ['discussions'],
      summary: 'Create comment',
      operationId: 'postApiPostsByUsernameByPostSlugCommentByCommentIdReply',
    },
  })
  .post('/api/posts/:username/:postSlug/comment/:commentId/reaction', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdReactionParams,
    body: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdReactionBody,
    detail: {
      tags: ['discussions'],
      summary: 'React to comment',
      operationId: 'postApiPostsByUsernameByPostSlugCommentByCommentIdReaction',
    },
  })
  .post('/api/posts/:username/:postSlug/comment/:commentId/hide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdHideParams,
    body: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdHideBody,
    detail: {
      tags: ['discussions'],
      summary: 'Hide comment',
      operationId: 'postApiPostsByUsernameByPostSlugCommentByCommentIdHide',
    },
  })
  .post('/api/posts/:username/:postSlug/comment/:commentId/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdEditParams,
    body: ApiModel.postApiPostsByUsernameByPostSlugCommentByCommentIdEditBody,
    detail: {
      tags: ['discussions'],
      summary: 'Update a comment',
      operationId: 'postApiPostsByUsernameByPostSlugCommentByCommentIdEdit',
    },
  })
  .get('/api/collections/:namespace/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCollectionsByNamespaceBySlugParams,
    response: { 200: ApiModel.getApiCollectionsByNamespaceBySlugResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'Get a collection',
      operationId: 'getApiCollectionsByNamespaceBySlug',
    },
  })
  .delete('/api/collections/:namespace/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCollectionsByNamespaceBySlugParams,
    detail: {
      tags: ['collections'],
      summary: 'Delete a collection',
      operationId: 'deleteApiCollectionsByNamespaceBySlug',
    },
  })
  .patch('/api/collections/:namespace/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiCollectionsByNamespaceBySlugParams,
    body: ApiModel.patchApiCollectionsByNamespaceBySlugBody,
    response: { 200: ApiModel.patchApiCollectionsByNamespaceBySlugResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'Update a collection',
      operationId: 'patchApiCollectionsByNamespaceBySlug',
    },
  })
  .post('/api/collections/:namespace/:slug/items', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCollectionsByNamespaceBySlugItemsParams,
    body: ApiModel.postApiCollectionsByNamespaceBySlugItemsBody,
    response: { 200: ApiModel.postApiCollectionsByNamespaceBySlugItemsResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'Add item',
      description: 'Add an item to a collection',
      operationId: 'postApiCollectionsByNamespaceBySlugItems',
    },
  })
  .post('/api/collections/:namespace/:slug/items/batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCollectionsByNamespaceBySlugItemsBatchParams,
    body: ApiModel.postApiCollectionsByNamespaceBySlugItemsBatchBody,
    detail: {
      tags: ['collections'],
      summary: 'Batch update items',
      description: 'Batch update items in a collection',
      operationId: 'postApiCollectionsByNamespaceBySlugItemsBatch',
    },
  })
  .delete('/api/collections/:namespace/:slug/items/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiCollectionsByNamespaceBySlugItemsBySlugParams,
    detail: {
      tags: ['collections'],
      summary: 'Delete item',
      description: 'Delete an item from a collection',
      operationId: 'deleteApiCollectionsByNamespaceBySlugItemsBySlug',
    },
  })
  .patch('/api/collections/:namespace/:slug/items/:slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchApiCollectionsByNamespaceBySlugItemsBySlugParams,
    body: ApiModel.patchApiCollectionsByNamespaceBySlugItemsBySlugBody,
    detail: {
      tags: ['collections'],
      summary: 'Update item',
      description: 'Update an item in a collection',
      operationId: 'patchApiCollectionsByNamespaceBySlugItemsBySlug',
    },
  })
  .get('/api/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiCollectionsQuery,
    response: { 200: ApiModel.getApiCollectionsResponse200 },
    detail: { tags: ['collections'], summary: 'Get collections', operationId: 'getApiCollections' },
  })
  .post('/api/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiCollectionsBody,
    response: {
      200: ApiModel.postApiCollectionsResponse200,
      409: ApiModel.postApiCollectionsResponse409,
    },
    detail: {
      tags: ['collections'],
      summary: 'Create a collection',
      operationId: 'postApiCollections',
    },
  })
  .get('/api/collections/:namespace/:slug/resource-group', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiCollectionsByNamespaceBySlugResourceGroupParams,
    response: { 200: ApiModel.getApiCollectionsByNamespaceBySlugResourceGroupResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'Collection resource group',
      operationId: 'getApiCollectionsByNamespaceBySlugResourceGroup',
    },
  })
  .post('/api/collections/:namespace/:slug/resource-group', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiCollectionsByNamespaceBySlugResourceGroupParams,
    body: ApiModel.postApiCollectionsByNamespaceBySlugResourceGroupBody,
    response: { 200: ApiModel.postApiCollectionsByNamespaceBySlugResourceGroupResponse200 },
    detail: {
      tags: ['collections'],
      summary: 'Collection resource group',
      description:
        'Assign, move, or unassign an organization-owned collection to a resource group. Pass null to unassign. User-owned collections are not eligible.',
      operationId: 'postApiCollectionsByNamespaceBySlugResourceGroup',
    },
  })
  .get('/api/buckets/:namespace/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoParams,
    response: { 200: ApiModel.getApiBucketsByNamespaceByRepoResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Get bucket details',
      operationId: 'getApiBucketsByNamespaceByRepo',
    },
  })
  .post('/api/buckets/:namespace/:repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBucketsByNamespaceByRepoParams,
    body: ApiModel.postApiBucketsByNamespaceByRepoBody,
    response: {
      200: ApiModel.postApiBucketsByNamespaceByRepoResponse200,
      409: ApiModel.postApiBucketsByNamespaceByRepoResponse409,
    },
    detail: {
      tags: ['buckets'],
      summary: 'Create bucket',
      operationId: 'postApiBucketsByNamespaceByRepo',
    },
  })
  .delete('/api/buckets/:namespace/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiBucketsByNamespaceByRepoParams,
    detail: {
      tags: ['buckets'],
      summary: 'Delete bucket',
      operationId: 'deleteApiBucketsByNamespaceByRepo',
    },
  })
  .get('/api/containers/:namespace/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceByRepoParams,
    response: { 200: ApiModel.getApiContainersByNamespaceByRepoResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Get bucket details',
      operationId: 'getApiContainersByNamespaceByRepo',
    },
  })
  .post('/api/containers/:namespace/:repo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiContainersByNamespaceByRepoParams,
    body: ApiModel.postApiContainersByNamespaceByRepoBody,
    response: {
      200: ApiModel.postApiContainersByNamespaceByRepoResponse200,
      409: ApiModel.postApiContainersByNamespaceByRepoResponse409,
    },
    detail: {
      tags: ['containers'],
      summary: 'Create bucket',
      operationId: 'postApiContainersByNamespaceByRepo',
    },
  })
  .delete('/api/containers/:namespace/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiContainersByNamespaceByRepoParams,
    detail: {
      tags: ['containers'],
      summary: 'Delete bucket',
      operationId: 'deleteApiContainersByNamespaceByRepo',
    },
  })
  .put('/api/buckets/:namespace/:repo/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiBucketsByNamespaceByRepoSettingsParams,
    body: ApiModel.putApiBucketsByNamespaceByRepoSettingsBody,
    response: { 200: ApiModel.putApiBucketsByNamespaceByRepoSettingsResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'Update bucket settings',
      operationId: 'putApiBucketsByNamespaceByRepoSettings',
    },
  })
  .put('/api/containers/:namespace/:repo/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiContainersByNamespaceByRepoSettingsParams,
    body: ApiModel.putApiContainersByNamespaceByRepoSettingsBody,
    response: { 200: ApiModel.putApiContainersByNamespaceByRepoSettingsResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'Update bucket settings',
      operationId: 'putApiContainersByNamespaceByRepoSettings',
    },
  })
  .delete('/api/containers/:namespace/:repo/tags/:tag', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiContainersByNamespaceByRepoTagsByTagParams,
    detail: {
      tags: ['containers'],
      summary: 'Delete tag',
      description:
        'Deletes a single tag from a container image. The underlying image data is untouched.',
      operationId: 'deleteApiContainersByNamespaceByRepoTagsByTag',
    },
  })
  .get('/api/buckets/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceParams,
    query: ApiModel.getApiBucketsByNamespaceQuery,
    response: { 200: ApiModel.getApiBucketsByNamespaceResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'List namespace buckets',
      operationId: 'getApiBucketsByNamespace',
    },
  })
  .get('/api/containers/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceParams,
    query: ApiModel.getApiContainersByNamespaceQuery,
    response: { 200: ApiModel.getApiContainersByNamespaceResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'List namespace buckets',
      operationId: 'getApiContainersByNamespace',
    },
  })
  .post('/api/buckets/:namespace/:repo/batch', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBucketsByNamespaceByRepoBatchParams,
    response: {
      200: ApiModel.postApiBucketsByNamespaceByRepoBatchResponse200,
      422: ApiModel.postApiBucketsByNamespaceByRepoBatchResponse422,
    },
    detail: {
      tags: ['buckets'],
      summary: 'Batch file operations',
      description:
        'Accepts NDJSON (newline-delimited JSON) where each line is an addFile, copyFile, updateMetadata, or deleteFile instruction.\nAll add/copy/update operations must come before all delete operations.\n\naddFile and copyFile set the whole state of the file: `mtime` and `mode` are cleared when omitted.\nupdateMetadata only changes the metadata it is given, on an existing file, without touching its content or `uploadedAt`.\n`mode` is the POSIX st_mode (decimal integer); with the S_IFLNK file type bits, the file is a symlink whose content is the target.\n\nJSON-lines payload:\n```json\n\t\'{"type":"addFile","path":"...","xetHash":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"copyFile","path":"...","xetHash":"...","sourceRepoType":"...","sourceRepoId":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"updateMetadata","path":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"deleteFile","path":"..."}\'\n```',
      operationId: 'postApiBucketsByNamespaceByRepoBatch',
    },
  })
  .post('/api/containers/:namespace/:repo/batch', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiContainersByNamespaceByRepoBatchParams,
    response: {
      200: ApiModel.postApiContainersByNamespaceByRepoBatchResponse200,
      422: ApiModel.postApiContainersByNamespaceByRepoBatchResponse422,
    },
    detail: {
      tags: ['containers'],
      summary: 'Batch file operations',
      description:
        'Accepts NDJSON (newline-delimited JSON) where each line is an addFile, copyFile, updateMetadata, or deleteFile instruction.\nAll add/copy/update operations must come before all delete operations.\n\naddFile and copyFile set the whole state of the file: `mtime` and `mode` are cleared when omitted.\nupdateMetadata only changes the metadata it is given, on an existing file, without touching its content or `uploadedAt`.\n`mode` is the POSIX st_mode (decimal integer); with the S_IFLNK file type bits, the file is a symlink whose content is the target.\n\nJSON-lines payload:\n```json\n\t\'{"type":"addFile","path":"...","xetHash":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"copyFile","path":"...","xetHash":"...","sourceRepoType":"...","sourceRepoId":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"updateMetadata","path":"...","mtime":...,"mtimeNanos":...,"contentType":"...","mode":...}\' +\n\t\'{"type":"deleteFile","path":"..."}\'\n```',
      operationId: 'postApiContainersByNamespaceByRepoBatch',
    },
  })
  .get('/api/buckets/:namespace/:repo/tree/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoTreeByPathParams,
    query: ApiModel.getApiBucketsByNamespaceByRepoTreeByPathQuery,
    response: { 200: ApiModel.getApiBucketsByNamespaceByRepoTreeByPathResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'List files',
      operationId: 'getApiBucketsByNamespaceByRepoTreeByPath',
    },
  })
  .get('/api/containers/:namespace/:repo/tree/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiContainersByNamespaceByRepoTreeByPathParams,
    query: ApiModel.getApiContainersByNamespaceByRepoTreeByPathQuery,
    response: { 200: ApiModel.getApiContainersByNamespaceByRepoTreeByPathResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'List files',
      operationId: 'getApiContainersByNamespaceByRepoTreeByPath',
    },
  })
  .get('/api/buckets/:namespace/:repo/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBucketsByNamespaceByRepoEventsParams,
    query: ApiModel.getApiBucketsByNamespaceByRepoEventsQuery,
    response: { 503: ApiModel.getApiBucketsByNamespaceByRepoEventsResponse503 },
    detail: {
      tags: ['buckets'],
      summary: 'Follow changes',
      description:
        'Server-sent events (`Accept: text/event-stream`) of the bucket\'s file changes, so clients can stop polling `/tree`.\n\nEvents:\n- `ready`: `{"cursor"}` — replay (if any) is done, live changes follow. `cursor` may be absent if the feed has seen no change yet.\n- `changes`: `{"cursor", "changes": [{"path", "op": "add" | "update" | "delete", "size"?, "xetHash"?, "uploadedAt"?, "mtime"?, "mtimeNanos"?, "mode"?, "contentType"?}]}` — a batch of changes coalesced over ~200ms. An `update` only carries the fields that changed (an identical re-upload has just `uploadedAt`, an `updateMetadata` just the metadata it changed); `mtime`/`mtimeNanos`/`mode` are `null` when a re-upload cleared them. `contentType` is only sent on an `update` that changed it. `xetHash` is omitted without content read access.\n- `reset`: `{"reason": "cursor_too_old"}` — the requested `cursor`/`since` is older than what the server buffers (about 15 minutes); the stream ends and the client must re-list. A `since` at or after the bucket\'s `updatedAt` never resets, however old.\n- `reconnect`: `{"cursor"}` — sent after 20 minutes or when the server shuts down (deploys), then the stream ends; reconnect with that cursor. Treat any other end of the stream the same way: reconnect with the last cursor you received.\n\nA `: ping` comment is sent every 30s. Resume with `?cursor=` (exclusive) or `?since=` (inclusive); without either, only live changes are sent.',
      operationId: 'getApiBucketsByNamespaceByRepoEvents',
    },
  })
  .post('/api/buckets/:namespace/:repo/paths-info', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiBucketsByNamespaceByRepoPathsInfoParams,
    body: ApiModel.postApiBucketsByNamespaceByRepoPathsInfoBody,
    response: { 200: ApiModel.postApiBucketsByNamespaceByRepoPathsInfoResponse200 },
    detail: {
      tags: ['buckets'],
      summary: 'List paths info',
      operationId: 'postApiBucketsByNamespaceByRepoPathsInfo',
    },
  })
  .post('/api/containers/:namespace/:repo/paths-info', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiContainersByNamespaceByRepoPathsInfoParams,
    body: ApiModel.postApiContainersByNamespaceByRepoPathsInfoBody,
    response: { 200: ApiModel.postApiContainersByNamespaceByRepoPathsInfoResponse200 },
    detail: {
      tags: ['containers'],
      summary: 'List paths info',
      operationId: 'postApiContainersByNamespaceByRepoPathsInfo',
    },
  })
  .get('/api/jobs/hardware', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiJobsHardwareResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Get job hardware',
      description: 'Get available job hardware',
      operationId: 'getApiJobsHardware',
    },
  })
  .get('/api/jobs/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceParams,
    query: ApiModel.getApiJobsByNamespaceQuery,
    response: { 200: ApiModel.getApiJobsByNamespaceResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'List jobs',
      description: 'List of jobs for an entity',
      operationId: 'getApiJobsByNamespace',
    },
  })
  .post('/api/jobs/:namespace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsByNamespaceParams,
    body: ApiModel.postApiJobsByNamespaceBody,
    response: { 200: ApiModel.postApiJobsByNamespaceResponse200 },
    detail: { tags: ['jobs'], summary: 'Start a job', operationId: 'postApiJobsByNamespace' },
  })
  .get('/api/jobs/:namespace/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceCountParams,
    query: ApiModel.getApiJobsByNamespaceCountQuery,
    response: { 200: ApiModel.getApiJobsByNamespaceCountResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Count jobs',
      description: 'Count the number of jobs for an entity with optional status stage filter',
      operationId: 'getApiJobsByNamespaceCount',
    },
  })
  .get('/api/jobs/:namespace/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceByJobIdParams,
    response: { 200: ApiModel.getApiJobsByNamespaceByJobIdResponse200 },
    detail: { tags: ['jobs'], summary: 'Get a job', operationId: 'getApiJobsByNamespaceByJobId' },
  })
  .get('/api/jobs/:namespace/:jobId/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceByJobIdLogsParams,
    query: ApiModel.getApiJobsByNamespaceByJobIdLogsQuery,
    detail: {
      tags: ['jobs'],
      summary: 'Stream job logs',
      description: 'Stream the logs of a job, using SSE',
      operationId: 'getApiJobsByNamespaceByJobIdLogs',
    },
  })
  .get('/api/jobs/:namespace/:jobId/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceByJobIdMetricsParams,
    detail: {
      tags: ['jobs'],
      summary: 'Stream job metrics',
      description: 'Stream the metrics of a job, using SSE',
      operationId: 'getApiJobsByNamespaceByJobIdMetrics',
    },
  })
  .get('/api/jobs/:namespace/:jobId/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiJobsByNamespaceByJobIdEventsParams,
    detail: {
      tags: ['jobs'],
      summary: 'Stream job events',
      description: 'Stream the events of a job, using SSE',
      operationId: 'getApiJobsByNamespaceByJobIdEvents',
    },
  })
  .post('/api/jobs/:namespace/:jobId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsByNamespaceByJobIdCancelParams,
    response: { 200: ApiModel.postApiJobsByNamespaceByJobIdCancelResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Cancel a job',
      operationId: 'postApiJobsByNamespaceByJobIdCancel',
    },
  })
  .post('/api/jobs/:namespace/:jobId/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiJobsByNamespaceByJobIdDuplicateParams,
    response: { 200: ApiModel.postApiJobsByNamespaceByJobIdDuplicateResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Duplicate a job',
      description: 'Duplicate an existing job, re-using its spec',
      operationId: 'postApiJobsByNamespaceByJobIdDuplicate',
    },
  })
  .put('/api/jobs/:namespace/:jobId/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiJobsByNamespaceByJobIdLabelsParams,
    body: ApiModel.putApiJobsByNamespaceByJobIdLabelsBody,
    response: { 200: ApiModel.putApiJobsByNamespaceByJobIdLabelsResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Update job labels',
      description: 'Replace user-provided labels on a job',
      operationId: 'putApiJobsByNamespaceByJobIdLabels',
    },
  })
  .put('/api/jobs/:namespace/:jobId/expose', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiJobsByNamespaceByJobIdExposeParams,
    body: ApiModel.putApiJobsByNamespaceByJobIdExposeBody,
    response: { 200: ApiModel.putApiJobsByNamespaceByJobIdExposeResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Job exposed ports',
      description:
        'Replace the exposed ports of a running job, applied live (no re-run). Ports listed in `portsPublic` are reachable without any authentication.',
      operationId: 'putApiJobsByNamespaceByJobIdExpose',
    },
  })
  .get('/api/scheduled-jobs/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiScheduledJobsByNamespaceParams,
    query: ApiModel.getApiScheduledJobsByNamespaceQuery,
    response: { 200: ApiModel.getApiScheduledJobsByNamespaceResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'List scheduled jobs',
      description: 'List scheduled jobs for an entity',
      operationId: 'getApiScheduledJobsByNamespace',
    },
  })
  .post('/api/scheduled-jobs/:namespace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiScheduledJobsByNamespaceParams,
    body: ApiModel.postApiScheduledJobsByNamespaceBody,
    response: { 200: ApiModel.postApiScheduledJobsByNamespaceResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Create scheduled job',
      operationId: 'postApiScheduledJobsByNamespace',
    },
  })
  .get('/api/scheduled-jobs/:namespace/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiScheduledJobsByNamespaceByJobIdParams,
    response: { 200: ApiModel.getApiScheduledJobsByNamespaceByJobIdResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Get scheduled job',
      operationId: 'getApiScheduledJobsByNamespaceByJobId',
    },
  })
  .delete('/api/scheduled-jobs/:namespace/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiScheduledJobsByNamespaceByJobIdParams,
    detail: {
      tags: ['jobs'],
      summary: 'Delete scheduled job',
      operationId: 'deleteApiScheduledJobsByNamespaceByJobId',
    },
  })
  .post('/api/scheduled-jobs/:namespace/:jobId/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiScheduledJobsByNamespaceByJobIdSuspendParams,
    detail: {
      tags: ['jobs'],
      summary: 'Suspend scheduled job',
      operationId: 'postApiScheduledJobsByNamespaceByJobIdSuspend',
    },
  })
  .post('/api/scheduled-jobs/:namespace/:jobId/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiScheduledJobsByNamespaceByJobIdResumeParams,
    detail: {
      tags: ['jobs'],
      summary: 'Resume scheduled job',
      operationId: 'postApiScheduledJobsByNamespaceByJobIdResume',
    },
  })
  .post('/api/scheduled-jobs/:namespace/:jobId/run', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiScheduledJobsByNamespaceByJobIdRunParams,
    response: {
      200: ApiModel.postApiScheduledJobsByNamespaceByJobIdRunResponse200,
      409: ApiModel.postApiScheduledJobsByNamespaceByJobIdRunResponse409,
    },
    detail: {
      tags: ['jobs'],
      summary: 'Run job',
      description:
        'Trigger a scheduled job run. Trigger a scheduled job to run immediately. Throws an error if an instance is already running and job spec does not allow concurrent runs.',
      operationId: 'postApiScheduledJobsByNamespaceByJobIdRun',
    },
  })
  .post('/api/scheduled-jobs/:namespace/:jobId/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiScheduledJobsByNamespaceByJobIdScheduleParams,
    body: ApiModel.postApiScheduledJobsByNamespaceByJobIdScheduleBody,
    response: { 200: ApiModel.postApiScheduledJobsByNamespaceByJobIdScheduleResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Update job schedule',
      operationId: 'postApiScheduledJobsByNamespaceByJobIdSchedule',
    },
  })
  .put('/api/scheduled-jobs/:namespace/:jobId/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiScheduledJobsByNamespaceByJobIdLabelsParams,
    body: ApiModel.putApiScheduledJobsByNamespaceByJobIdLabelsBody,
    response: { 200: ApiModel.putApiScheduledJobsByNamespaceByJobIdLabelsResponse200 },
    detail: {
      tags: ['jobs'],
      summary: 'Scheduled job labels',
      description: 'Replace user-provided labels on a scheduled job',
      operationId: 'putApiScheduledJobsByNamespaceByJobIdLabels',
    },
  })
  .post('/api/partners/:provider/models', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiPartnersByProviderModelsParams,
    body: ApiModel.postApiPartnersByProviderModelsBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Create provider mapping',
      description:
        'Register a model mapping for your inference provider. Requires a write token of the provider organization.',
      operationId: 'postApiPartnersByProviderModels',
    },
  })
  .put('/api/partners/:provider/models/:mappingId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiPartnersByProviderModelsByMappingIdStatusParams,
    body: ApiModel.putApiPartnersByProviderModelsByMappingIdStatusBody,
    detail: {
      tags: ['inference-providers'],
      summary: 'Update mapping status',
      description: "Update the status of one of your inference provider's model mappings.",
      operationId: 'putApiPartnersByProviderModelsByMappingIdStatus',
    },
  })
