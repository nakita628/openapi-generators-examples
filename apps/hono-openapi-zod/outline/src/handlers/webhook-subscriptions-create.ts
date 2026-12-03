import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WebhookSubscriptionSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const webhookSubscriptionsCreateHandler = new Hono().post(
  '/webhookSubscriptions.create',
  describeRoute({
    tags: ['WebhookSubscriptions'],
    summary: 'Create a webhook subscription',
    description:
      'Create a webhook subscription for the workspace. Only workspace administrators can access this endpoint.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: WebhookSubscriptionSchema.exactOptional() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'webhookSubscriptionsCreate',
  }),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .max(255)
        .meta({
          description: 'A descriptive name for the webhook subscription.',
          examples: ['Production webhook'],
        }),
      url: z
        .url()
        .max(1024)
        .meta({
          description:
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          examples: ['https://example.com/webhooks/outline'],
        }),
      secret: z
        .string()
        .nullable()
        .meta({
          description: 'An optional secret used to sign webhook requests.',
          examples: ['ol_whs_1234567890abcdef'],
        })
        .exactOptional(),
      events: z
        .array(z.string())
        .meta({
          description:
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          examples: [['documents.create', 'documents.update']],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
