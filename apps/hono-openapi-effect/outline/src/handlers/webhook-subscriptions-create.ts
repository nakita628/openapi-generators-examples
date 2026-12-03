import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(WebhookSubscriptionSchema) }),
              ),
            ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'A descriptive name for the webhook subscription.',
          jsonSchemaExamples: ['Production webhook'],
        }),
        url: Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({
          description:
            'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
          jsonSchemaExamples: ['https://example.com/webhooks/outline'],
        }),
        secret: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An optional secret used to sign webhook requests.',
            jsonSchemaExamples: ['ol_whs_1234567890abcdef'],
          }),
        ),
        events: Schema.Array(Schema.String).annotate({
          description:
            'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
          jsonSchemaExamples: [['documents.create', 'documents.update']],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
