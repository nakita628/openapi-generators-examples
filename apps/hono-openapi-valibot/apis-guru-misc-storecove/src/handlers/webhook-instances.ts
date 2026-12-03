import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WebhookInstanceSchema } from '../components'

export const webhookInstancesHandler = new Hono()
  .get(
    '/webhook_instances/',
    describeRoute({
      description:
        'GET a WebhookInstance from the queue. After processing it successfully, DELETE it and GET the next one. When a 204 is received, the queue is empty and the polling process can sleep for a while.',
      operationId: 'get_webhook_instances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookInstanceSchema) } },
          description: 'Success',
        },
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'GET a WebhookInstance',
      tags: ['WebhookInstances'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_instances/:guid',
    describeRoute({
      description: 'DELETE a specific WebhookInstance',
      operationId: 'delete_webhook_instance',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'DELETE a WebhookInstance',
      tags: ['WebhookInstances'],
    }),
    validator(
      'param',
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
