import { Elysia } from 'elysia'
import { AuthProviderSchema, WebhookSchema, WebhookLogSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ AuthProvider: AuthProviderSchema, Webhook: WebhookSchema, WebhookLog: WebhookLogSchema })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: { 200: WebhooksModel.getWebhooksResponse200 },
    detail: { tags: ['Administration'], summary: 'Get webhooks', operationId: 'getWebhooks' },
  })
  .post('/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.postWebhooksQuery,
    body: WebhooksModel.postWebhooksBody,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Adds a new webhook',
      operationId: 'postWebhooks',
    },
  })
  .delete('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.deleteWebhooksQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Deletes all webhooks',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      operationId: 'deleteWebhooks',
    },
  })
  .get('/webhooks/auth', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksAuthQuery,
    response: { 200: WebhooksModel.getWebhooksAuthResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get webhooks authentication types',
      operationId: 'getWebhooksAuth',
    },
  })
  .post('/webhooks/auth', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.postWebhooksAuthQuery,
    body: WebhooksModel.postWebhooksAuthBody,
    response: { 200: 'AuthProvider' },
    detail: {
      tags: ['Administration'],
      summary: 'Adds a new webhook authentication type',
      operationId: 'postWebhooksAuth',
    },
  })
  .delete('/webhooks/auth', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.deleteWebhooksAuthQuery,
    response: { 200: 'AuthProvider' },
    detail: {
      tags: ['Administration'],
      summary: 'Deletes all webhook authentication types',
      operationId: 'deleteWebhooksAuth',
    },
  })
  .put('/webhooks/auth/:id_auth', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksAuthById_authParams,
    query: WebhooksModel.putWebhooksAuthById_authQuery,
    body: WebhooksModel.putWebhooksAuthById_authBody,
    response: { 200: 'AuthProvider' },
    detail: {
      tags: ['Administration'],
      summary: 'Updates the webhook authentication type',
      operationId: 'putWebhooksAuthById_auth',
    },
  })
  .post('/webhooks/auth/:id_auth', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksAuthById_authParams,
    query: WebhooksModel.postWebhooksAuthById_authQuery,
    body: WebhooksModel.postWebhooksAuthById_authBody,
    response: { 200: 'AuthProvider' },
    detail: {
      tags: ['Administration'],
      summary: 'Updates the webhook authentication type',
      operationId: 'postWebhooksAuthById_auth',
    },
  })
  .delete('/webhooks/auth/:id_auth', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksAuthById_authParams,
    query: WebhooksModel.deleteWebhooksAuthById_authQuery,
    response: { 200: 'AuthProvider' },
    detail: {
      tags: ['Administration'],
      summary: 'Deletes the webhook authentication type',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      operationId: 'deleteWebhooksAuthById_auth',
    },
  })
  .put('/webhooks/:id_webhook', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.putWebhooksById_webhookParams,
    query: WebhooksModel.putWebhooksById_webhookQuery,
    body: WebhooksModel.putWebhooksById_webhookBody,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Updates a webhook',
      operationId: 'putWebhooksById_webhook',
    },
  })
  .post('/webhooks/:id_webhook', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksById_webhookParams,
    query: WebhooksModel.postWebhooksById_webhookQuery,
    body: WebhooksModel.postWebhooksById_webhookBody,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Updates a webhook',
      operationId: 'postWebhooksById_webhook',
    },
  })
  .delete('/webhooks/:id_webhook', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksById_webhookParams,
    query: WebhooksModel.deleteWebhooksById_webhookQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Deletes a webhook',
      description: 'Updates the deleted field with the date of the deletion<br><br>',
      operationId: 'deleteWebhooksById_webhook',
    },
  })
  .get('/webhooks/:id_webhook/add_to_data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksById_webhookAdd_to_dataParams,
    query: WebhooksModel.getWebhooksById_webhookAdd_to_dataQuery,
    response: { 200: WebhooksModel.getWebhooksById_webhookAdd_to_dataResponse200 },
    detail: {
      tags: ['Administration'],
      summary:
        'retrieve the list of the value to add in webhooks when sending the requested webhook',
      operationId: 'getWebhooksById_webhookAdd_to_data',
    },
  })
  .post('/webhooks/:id_webhook/add_to_data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksById_webhookAdd_to_dataParams,
    query: WebhooksModel.postWebhooksById_webhookAdd_to_dataQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'Setup a field to store in user config when calling the endpoint',
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      operationId: 'postWebhooksById_webhookAdd_to_data',
    },
  })
  .delete('/webhooks/:id_webhook/add_to_data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksById_webhookAdd_to_dataParams,
    query: WebhooksModel.deleteWebhooksById_webhookAdd_to_dataQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'delete all entries',
      operationId: 'deleteWebhooksById_webhookAdd_to_data',
    },
  })
  .get('/webhooks/:id_webhook/add_to_data/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksById_webhookAdd_to_dataByKeyParams,
    query: WebhooksModel.getWebhooksById_webhookAdd_to_dataByKeyQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'retrieve the value to add in the requested webhook for the requested name',
      operationId: 'getWebhooksById_webhookAdd_to_dataByKey',
    },
  })
  .post('/webhooks/:id_webhook/add_to_data/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.postWebhooksById_webhookAdd_to_dataByKeyParams,
    query: WebhooksModel.postWebhooksById_webhookAdd_to_dataByKeyQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'upate the requested field to store in user config when calling the endpoint',
      description:
        'For each parameter, a value will be added in the webhook data. Use the key to set the name of the field. The values that can be added are to be found in the user configuration.<br><br>',
      operationId: 'postWebhooksById_webhookAdd_to_dataByKey',
    },
  })
  .delete('/webhooks/:id_webhook/add_to_data/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhooksById_webhookAdd_to_dataByKeyParams,
    query: WebhooksModel.deleteWebhooksById_webhookAdd_to_dataByKeyQuery,
    response: { 200: 'Webhook' },
    detail: {
      tags: ['Administration'],
      summary: 'delete the requested entry',
      operationId: 'deleteWebhooksById_webhookAdd_to_dataByKey',
    },
  })
  .get('/webhooks/:id_webhook/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhooksById_webhookLogsParams,
    query: WebhooksModel.getWebhooksById_webhookLogsQuery,
    response: { 200: WebhooksModel.getWebhooksById_webhookLogsResponse200 },
    detail: {
      tags: ['Administration'],
      summary: 'Get webhooks logs.',
      description:
        'Get logs of the webhooks.<br><br>By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      operationId: 'getWebhooksById_webhookLogs',
    },
  })
