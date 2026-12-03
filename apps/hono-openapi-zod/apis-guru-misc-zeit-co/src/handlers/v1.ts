import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WebhookSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/integrations/webhooks',
    describeRoute({
      operationId: 'getWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(WebhookSchema)
                  .meta({ description: 'An Array of webhooks for the given account' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of existent webhooks',
      tags: ['webhooks'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/integrations/webhooks',
    describeRoute({
      operationId: 'createWebhook',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a new webhook',
      tags: ['webhooks'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'A name to assign to the webhook' }),
        url: z.string().meta({ description: 'The URL ZEIT will post to when events happen' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/integrations/webhooks/:id',
    describeRoute({
      operationId: 'deleteWebhooks',
      responses: { '204': { description: 'OK' } },
      summary: 'Remove a webhook by id',
      tags: ['webhooks'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
