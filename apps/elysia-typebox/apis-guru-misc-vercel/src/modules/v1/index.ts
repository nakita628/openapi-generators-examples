import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/deployments/:deploymentId/checks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllChecksParams,
    query: V1Model.getAllChecksQuery,
    response: { 200: V1Model.getAllChecksResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checks'],
      summary: 'Retrieve a list of all checks',
      description: 'List all of the checks created for a deployment.',
      operationId: 'getAllChecks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/deployments/:deploymentId/checks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createCheckParams,
    query: V1Model.createCheckQuery,
    body: V1Model.createCheckBody,
    response: { 200: V1Model.createCheckResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checks'],
      summary: 'Creates a new Check',
      description:
        'Creates a new check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'createCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/deployments/:deploymentId/checks/:checkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCheckParams,
    query: V1Model.getCheckQuery,
    response: { 200: V1Model.getCheckResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['checks'],
      summary: 'Get a single check',
      description: 'Return a detailed response for a single check.',
      operationId: 'getCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/deployments/:deploymentId/checks/:checkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateCheckParams,
    query: V1Model.updateCheckQuery,
    body: V1Model.updateCheckBody,
    response: {
      200: V1Model.updateCheckResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Update a check',
      description:
        'Update an existing check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'updateCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/deployments/:deploymentId/checks/:checkId/rerequest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.rerequestCheckParams,
    query: V1Model.rerequestCheckQuery,
    response: {
      200: V1Model.rerequestCheckResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Rerequest a check',
      description: 'Rerequest a selected check that has failed.',
      operationId: 'rerequestCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/domains/records/:recordId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRecordParams,
    query: V1Model.updateRecordQuery,
    body: V1Model.updateRecordBody,
    response: {
      200: V1Model.updateRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Update an existing DNS record',
      description: 'Updates an existing DNS record for a domain name.',
      operationId: 'updateRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/configuration/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurationParams,
    query: V1Model.getConfigurationQuery,
    response: {
      200: V1Model.getConfigurationResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Retrieve an integration configuration',
      description:
        'Allows to retrieve a the configuration with the provided id in case it exists. The authenticated user or team must be the owner of the config in order to access it.',
      operationId: 'getConfiguration',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/integrations/configuration/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigurationParams,
    query: V1Model.deleteConfigurationQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Delete an integration configuration',
      description:
        'Allows to remove the configuration with the `id` provided in the parameters. The configuration and all of its resources will be removed. This includes Webhooks, LogDrains and Project Env variables.',
      operationId: 'deleteConfiguration',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/configurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigurationsQuery,
    response: { 200: V1Model.getConfigurationsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'Get configurations for the authenticated user or team',
      description:
        'Allows to retrieve all configurations for an authenticated integration. When the `project` view is used, configurations generated for the authorization flow will be filtered out of the results.',
      operationId: 'getConfigurations',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/git-namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.gitNamespacesQuery,
    response: { 200: V1Model.gitNamespacesResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'List git namespaces by provider',
      description:
        'Lists git namespaces for a supported provider. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider is not provided, it will try to obtain it from the user that authenticated the request.',
      operationId: 'gitNamespaces',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/integrations/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteIntegrationLogDrainParams,
    query: V1Model.deleteIntegrationLogDrainQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Deletes the Integration log drain with the provided `id`',
      description:
        'Deletes the Integration log drain with the provided `id`. When using an OAuth2 Token, the log drain can be deleted only if the integration owns it.',
      operationId: 'deleteIntegrationLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/search-repo', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getV1IntegrationsSearchRepoQuery,
    response: { 200: V1Model.getV1IntegrationsSearchRepoResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['integrations'],
      summary: 'List git repositories linked to namespace by provider',
      description:
        'Lists git repositories linked to a namespace `id` for a supported provider. A specific namespace `id` can be obtained via the `git-namespaces`  endpoint. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider or namespace is not provided, it will try to obtain it from the user that authenticated the request.',
      operationId: 'getV1IntegrationsSearchRepo',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/log-drains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigurableLogDrainsQuery,
    response: { 200: V1Model.getConfigurableLogDrainsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a list of Configurable Log Drains',
      description:
        'Retrieves a list of Configurable Log Drains. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
      operationId: 'getConfigurableLogDrains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/log-drains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createConfigurableLogDrainQuery,
    body: V1Model.createConfigurableLogDrainBody,
    response: { 200: V1Model.createConfigurableLogDrainResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Creates a Configurable Log Drain',
      description:
        'Creates a configurable log drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed)',
      operationId: 'createConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurableLogDrainParams,
    query: V1Model.getConfigurableLogDrainQuery,
    response: {
      200: V1Model.getConfigurableLogDrainResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a Configurable Log Drain',
      description:
        'Retrieves a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
      operationId: 'getConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigurableLogDrainParams,
    query: V1Model.deleteConfigurableLogDrainQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['logDrains'],
      summary: 'Deletes a Configurable Log Drain',
      description:
        'Deletes a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be deleted.',
      operationId: 'deleteConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:idOrName/env/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectEnvParams,
    query: V1Model.getProjectEnvQuery,
    response: {
      200: V1Model.getProjectEnvResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve the decrypted value of an environment variable of a project by id',
      description: 'Retrieve the environment variable for a given project.',
      operationId: 'getProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createTeamBody,
    response: { 200: V1Model.createTeamResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Create a Team',
      description:
        'Create a new Team under your account. You need to send a POST request with the desired Team slug, and optionally the Team name.',
      operationId: 'createTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTeamParams,
    body: V1Model.deleteTeamBody,
    response: {
      200: V1Model.deleteTeamResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Delete a Team',
      description:
        'Delete a team under your account. You need to send a `DELETE` request with the desired team `id`. An optional array of reasons for deletion may also be sent.',
      operationId: 'deleteTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId/invites/:inviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTeamInviteCodeParams,
    response: {
      200: V1Model.deleteTeamInviteCodeResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Delete a Team invite code',
      description: 'Delete an active Team invite code.',
      operationId: 'deleteTeamInviteCode',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.inviteUserToTeamParams,
    body: V1Model.inviteUserToTeamBody,
    response: {
      200: V1Model.inviteUserToTeamResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Invite a user',
      description:
        'Invite a user to join the team specified in the URL. The authenticated user needs to be an `OWNER` in order to successfully invoke this endpoint. The user can be specified with an email or an ID. If both email and ID are provided, ID will take priority.',
      operationId: 'inviteUserToTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/members/teams/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.joinTeamParams,
    body: V1Model.joinTeamBody,
    response: {
      200: V1Model.joinTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Join a team',
      description: 'Join a team with a provided invite code or team ID.',
      operationId: 'joinTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId/members/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeTeamMemberParams,
    response: {
      200: V1Model.removeTeamMemberResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Remove a Team Member',
      description:
        'Remove a Team Member from the Team, or dismiss a user that requested access, or leave a team.',
      operationId: 'removeTeamMember',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/teams/:teamId/members/:uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTeamMemberParams,
    body: V1Model.updateTeamMemberBody,
    response: {
      200: V1Model.updateTeamMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Update a Team Member',
      description:
        'Update the membership of a Team Member on the Team specified by `teamId`, such as changing the _role_ of the member, or confirming a request to join the Team for an unconfirmed member. The authenticated user must be an `OWNER` of the Team.',
      operationId: 'updateTeamMember',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.requestAccessToTeamParams,
    body: V1Model.requestAccessToTeamBody,
    response: {
      200: V1Model.requestAccessToTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Request access to a team',
      description:
        'Request access to a team as a member. An owner has to approve the request. Only 10 users can request access to a team at the same time.',
      operationId: 'requestAccessToTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/teams/:teamId/request/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamAccessRequestParams,
    response: {
      200: V1Model.getTeamAccessRequestResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Get access request status',
      description:
        "Check the status of a join request. It'll respond with a 404 if the request has been declined. If no `userId` path segment was provided, this endpoint will instead return the status of the authenticated user.",
      operationId: 'getTeamAccessRequest',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.requestDeleteBody,
    response: { 202: V1Model.requestDeleteResponse202, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'Delete User Account',
      description:
        'Initiates the deletion process for the currently authenticated User, by sending a deletion confirmation email. The email contains a link that the user needs to visit in order to proceed with the deletion process.',
      operationId: 'requestDelete',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getWebhooksQuery,
    response: { 200: V1Model.getWebhooksResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get a list of webhooks',
      description: 'Get a list of webhooks',
      operationId: 'getWebhooks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createWebhookQuery,
    body: V1Model.createWebhookBody,
    response: { 200: V1Model.createWebhookResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Creates a webhook',
      description: 'Creates a webhook',
      operationId: 'createWebhook',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWebhookParams,
    query: V1Model.getWebhookQuery,
    response: { 200: V1Model.getWebhookResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Get a webhook',
      description: 'Get a webhook',
      operationId: 'getWebhook',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteWebhookParams,
    query: V1Model.deleteWebhookQuery,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      operationId: 'deleteWebhook',
      security: [{ bearerToken: [] }],
    },
  })
