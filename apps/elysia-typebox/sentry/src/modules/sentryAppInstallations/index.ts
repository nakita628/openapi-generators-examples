import { Elysia, t } from 'elysia'
import { SentryAppInstallationsModel } from './model'

export const sentryAppInstallations = new Elysia()
  .post('/sentry-app-installations/:uuid/external-issue-actions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SentryAppInstallationsModel.executeSentryAppInstallationExternalIssueActionParams,
    query: SentryAppInstallationsModel.executeSentryAppInstallationExternalIssueActionQuery,
    body: SentryAppInstallationsModel.executeSentryAppInstallationExternalIssueActionBody,
    response: {
      200: SentryAppInstallationsModel.executeSentryAppInstallationExternalIssueActionResponse200,
      201: SentryAppInstallationsModel.executeSentryAppInstallationExternalIssueActionResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Integration'],
      summary: 'Create or Link an External Issue Through a Sentry App',
      description:
        "**Experimental:** This API is under active development and may change.\n\nInvoke the installed app's issue-link callback and store the returned association.\nSubmit the app-specific form fields alongside `groupId`, `action`, and `uri`.\nThe installation UUID, form fields, and `uri` come from the organization's\n`issue-link` Sentry App components.\n\nFor `action=link`, the optional `expectedExternalIssueUrl` query parameter\nrequires an exact canonical `webUrl` match. An existing matching link is\nreturned with HTTP 200 without calling the App; a different link\nreturns 409. The callback must also return this URL before a new link is\nsaved. Callback effects cannot be rolled back if its response conflicts.\nA new association returns HTTP 201. Omitting the parameter preserves the\nApp's existing replacement behavior and HTTP 200 response.",
      operationId: 'executeSentryAppInstallationExternalIssueAction',
      security: [{ auth_token: ['event:admin', 'event:write'] }],
    },
  })
  .get('/sentry-app-installations/:uuid/external-requests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SentryAppInstallationsModel.getSentryAppInstallationExternalRequestOptionsParams,
    query: SentryAppInstallationsModel.getSentryAppInstallationExternalRequestOptionsQuery,
    response: {
      200: SentryAppInstallationsModel.getSentryAppInstallationExternalRequestOptionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integration'],
      summary: "Retrieve a Sentry App's Select Field Options",
      description:
        '**Experimental:** This API is under active development and may change.\n\nRequest select options from the installed app. Each choice contains its value followed by its label.',
      operationId: 'getSentryAppInstallationExternalRequestOptions',
      security: [{ auth_token: ['org:admin', 'org:integrations', 'org:read', 'org:write'] }],
    },
  })
  .post('/sentry-app-installations/:uuid/external-issues', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SentryAppInstallationsModel.CreateOrUpdateAnExternalIssueParams,
    body: SentryAppInstallationsModel.CreateOrUpdateAnExternalIssueBody,
    response: {
      200: SentryAppInstallationsModel.CreateOrUpdateAnExternalIssueResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Integration'],
      description: 'Create or update an external issue from an integration platform integration.',
      operationId: 'Create or update an External Issue',
      security: [{ auth_token: ['event:write'] }],
    },
  })
  .delete(
    '/sentry-app-installations/:uuid/external-issues/:external_issue_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: SentryAppInstallationsModel.DeleteAnExternalIssueParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
      detail: {
        tags: ['Integration'],
        description: 'Delete an external issue.',
        operationId: 'Delete an External Issue',
        security: [{ auth_token: ['event:write', 'event:admin'] }],
      },
    },
  )
