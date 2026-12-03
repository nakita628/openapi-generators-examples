import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PortainerWebhookSchema,
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(PortainerWebhookSchema)) } },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List webhooks',
      tags: ['webhooks'],
    }),
    validator('query', v.partial(v.object({ filters: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerWebhookSchema) } },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'A webhook for this resource already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a webhook',
      tags: ['webhooks'],
    }),
    validator('json', WebhooksWebhookCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PortainerWebhookSchema) } },
        },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a webhook',
      tags: ['webhooks'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WebhooksWebhookUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id',
    describeRoute({
      description:
        'Acts on a passed in token UUID to restart the docker service\n**Access policy**: public',
      responses: {
        '202': { description: 'Webhook executed' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Execute a webhook',
      tags: ['webhooks'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '202': { description: 'Webhook deleted' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete a webhook',
      tags: ['webhooks'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
