import { Elysia, t } from 'elysia'
import {
  CreateOAuthClientRequestSchema,
  OAuthClientSchema,
  PaginationSchema,
  UpdateOAuthClientRequestSchema,
  WebhookSubscriptionSchema,
  WebhookSubscriptionUpdateSchema,
} from '../../components/schemas'
import { WebhookSubscriptionsModel } from './model'

export const webhookSubscriptions = new Elysia()
  .model({
    CreateOAuthClientRequest: CreateOAuthClientRequestSchema,
    OAuthClient: OAuthClientSchema,
    Pagination: PaginationSchema,
    UpdateOAuthClientRequest: UpdateOAuthClientRequestSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
    WebhookSubscriptionUpdate: WebhookSubscriptionUpdateSchema,
  })
  .get('/webhook_subscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WebhookSubscriptionsModel.listWebhookSubscriptionsQuery,
    headers: WebhookSubscriptionsModel.listWebhookSubscriptionsHeaders,
    response: {
      200: WebhookSubscriptionsModel.listWebhookSubscriptionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List webhook subscriptions',
      description:
        'List existing webhook subscriptions.\n\nThe `filter_type` and `filter_id` query parameters may be used to only show subscriptions\nfor a particular _service_ or _team_.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      operationId: 'listWebhookSubscriptions',
    },
  })
  .post('/webhook_subscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhookSubscriptionsModel.createWebhookSubscriptionHeaders,
    body: WebhookSubscriptionsModel.createWebhookSubscriptionBody,
    response: {
      200: WebhookSubscriptionsModel.createWebhookSubscriptionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook subscription',
      description:
        'Creates a new webhook subscription.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      operationId: 'createWebhookSubscription',
    },
  })
  .get('/webhook_subscriptions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.getWebhookSubscriptionParams,
    headers: WebhookSubscriptionsModel.getWebhookSubscriptionHeaders,
    response: {
      200: WebhookSubscriptionsModel.getWebhookSubscriptionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook subscription',
      description:
        'Gets details about an existing webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      operationId: 'getWebhookSubscription',
    },
  })
  .put('/webhook_subscriptions/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.updateWebhookSubscriptionParams,
    headers: WebhookSubscriptionsModel.updateWebhookSubscriptionHeaders,
    body: 'WebhookSubscriptionUpdate',
    response: {
      200: WebhookSubscriptionsModel.updateWebhookSubscriptionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook subscription',
      description:
        'Updates an existing webhook subscription.\n\nOnly the fields being updated need to be included on the request.  This operation does not\nsupport updating the `delivery_method` of the webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      operationId: 'updateWebhookSubscription',
    },
  })
  .delete('/webhook_subscriptions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.deleteWebhookSubscriptionParams,
    headers: WebhookSubscriptionsModel.deleteWebhookSubscriptionHeaders,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook subscription',
      description:
        'Deletes a webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      operationId: 'deleteWebhookSubscription',
    },
  })
  .post('/webhook_subscriptions/:id/enable', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.enableWebhookSubscriptionParams,
    headers: WebhookSubscriptionsModel.enableWebhookSubscriptionHeaders,
    response: {
      200: WebhookSubscriptionsModel.enableWebhookSubscriptionResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Enable a webhook subscription',
      description:
        "Enable a webhook subscription that is temporarily disabled. (This API does not require a request body.)\n\nWebhook subscriptions can become temporarily disabled when the subscription's delivery method is repeatedly rejected by the server.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n",
      operationId: 'enableWebhookSubscription',
    },
  })
  .post('/webhook_subscriptions/:id/ping', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.testWebhookSubscriptionParams,
    headers: WebhookSubscriptionsModel.testWebhookSubscriptionHeaders,
    response: { 202: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Test a webhook subscription',
      description:
        'Test a webhook subscription.\n\nFires a test event against the webhook subscription.  If properly configured,\nthis will deliver the `pagey.ping` webhook event to the destination.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      operationId: 'testWebhookSubscription',
    },
  })
  .get('/webhook_subscriptions/oauth_clients', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WebhookSubscriptionsModel.listOauthClientsHeaders,
    response: {
      200: WebhookSubscriptionsModel.listOauthClientsResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'List OAuth clients',
      description:
        'List all OAuth clients for webhook subscriptions. Maximum of 10 clients per account.\n\nRequires admin or owner role permissions.\n',
      operationId: 'listOauthClients',
    },
  })
  .post('/webhook_subscriptions/oauth_clients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhookSubscriptionsModel.createOauthClientHeaders,
    body: 'CreateOAuthClientRequest',
    response: {
      201: WebhookSubscriptionsModel.createOauthClientResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create an OAuth client',
      description:
        'Create a new OAuth client for webhook subscriptions. The client credentials will be validated by attempting to obtain an access token before creation.\n\nRequires admin or owner role permissions.\n\nMaximum of 10 OAuth clients per account.\n',
      operationId: 'createOauthClient',
    },
  })
  .get('/webhook_subscriptions/oauth_clients/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.getOauthClientParams,
    headers: WebhookSubscriptionsModel.getOauthClientHeaders,
    response: {
      200: WebhookSubscriptionsModel.getOauthClientResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get an OAuth client',
      description:
        'Get details of a specific OAuth client by ID.\n\nRequires admin or owner role permissions.\n',
      operationId: 'getOauthClient',
    },
  })
  .put('/webhook_subscriptions/oauth_clients/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.updateOauthClientParams,
    headers: WebhookSubscriptionsModel.updateOauthClientHeaders,
    body: 'UpdateOAuthClientRequest',
    response: {
      200: WebhookSubscriptionsModel.updateOauthClientResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update an OAuth client',
      description:
        'Update an existing OAuth client. Any change will trigger token validation with the OAuth server.\n\nRequires admin or owner role permissions.\n',
      operationId: 'updateOauthClient',
    },
  })
  .delete('/webhook_subscriptions/oauth_clients/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhookSubscriptionsModel.deleteOauthClientParams,
    headers: WebhookSubscriptionsModel.deleteOauthClientHeaders,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete an OAuth client',
      description:
        'Delete an OAuth client. This will also remove the OAuth client association from any webhook subscriptions using it.\n\nRequires admin or owner role permissions.\n',
      operationId: 'deleteOauthClient',
    },
  })
