import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WebhookSubscriptionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const webhookSubscriptionsUpdateHandler = new Hono().post(
  '/webhookSubscriptions.update',
  describeRoute({
    tags: ['WebhookSubscriptions'],
    summary: 'Update a webhook subscription',
    description:
      'Update an existing webhook subscription. Updating a disabled subscription enables it again. Only workspace administrators can access this endpoint.',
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'webhookSubscriptionsUpdate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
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
