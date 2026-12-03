import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WebhooksSchema,
  WebhooksActiveSchema,
  WebhooksCallbackURLSchema,
  WebhooksDescriptionSchema,
  WebhooksIdModelSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks',
    describeRoute({
      operationId: 'addWebhooks',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addWebhooks()',
      tags: ['webhook'],
    }),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/',
    describeRoute({
      operationId: 'updateWebhooks',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooks()',
      tags: ['webhook'],
    }),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook',
    describeRoute({
      operationId: 'getWebhooksByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getWebhooksByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook',
    describeRoute({
      operationId: 'updateWebhooksByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooksByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:idWebhook',
    describeRoute({
      operationId: 'deleteWebhooksByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteWebhooksByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/active',
    describeRoute({
      operationId: 'updateWebhooksActiveByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooksActiveByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksActiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/callbackURL',
    describeRoute({
      operationId: 'updateWebhooksCallbackURLByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooksCallbackURLByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksCallbackURLSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/description',
    describeRoute({
      operationId: 'updateWebhooksDescriptionByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooksDescriptionByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksDescriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:idWebhook/idModel',
    describeRoute({
      operationId: 'updateWebhooksIdModelByIdWebhook',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateWebhooksIdModelByIdWebhook()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', WebhooksIdModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:idWebhook/:field',
    describeRoute({
      operationId: 'getWebhooksByIdWebhookByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getWebhooksByIdWebhookByField()',
      tags: ['webhook'],
    }),
    validator('param', v.object({ idWebhook: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
