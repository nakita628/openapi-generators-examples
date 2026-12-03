import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EventListSchema,
  EventTypeListSchema,
  WebhookListSchema,
  WebhookLookupListSchema,
  Error2Schema,
  EventSchema,
  EventResendSchema,
  PatchRequestSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureSchema,
  VerifyWebhookSignatureResponseSchema,
  WebhookSchema,
  WebhooksLookupSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/notifications/webhooks',
    describeRoute({
      summary: 'List webhooks',
      description: 'Lists webhooks for an app.',
      operationId: 'webhooks.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhooks with webhook details.',
          content: { 'application/json': { schema: resolver(WebhookListSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator(
      'query',
      v.object({ anchor_type: v.optional(v.picklist(['APPLICATION', 'ACCOUNT']), 'APPLICATION') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks',
    describeRoute({
      summary: 'Create webhook',
      description: 'Subscribes your webhook listener to events.',
      operationId: 'webhooks.post',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body with a [`webhook`](/docs/api/webhooks/v1/#definition-webhook) object that includes the webhook ID for later use.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id',
    describeRoute({
      summary: 'Show webhook details',
      description: 'Shows details for a webhook, by ID.',
      operationId: 'webhooks.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook details.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks/:webhook_id',
    describeRoute({
      summary: 'Delete webhook',
      description: 'Deletes a webhook, by ID.',
      operationId: 'webhooks.delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/notifications/webhooks/:webhook_id',
    describeRoute({
      summary: 'Update webhook',
      description:
        'Updates a webhook to replace webhook fields with new values. Supports only the `replace` operation. Pass a `json_patch` object with `replace` operation and `path`, which is `/url` for a URL or `/event_types` for events. The `value` is either the URL or a list of events.',
      operationId: 'webhooks.update',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook details.',
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    validator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks/:webhook_id/event-types',
    describeRoute({
      summary: 'List event subscriptions for webhook',
      description: 'Lists event subscriptions for a webhook, by ID.',
      operationId: 'event-types.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists event subscriptions for a webhook.',
          content: { 'application/json': { schema: resolver(EventTypeListSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-lookup',
    describeRoute({
      summary: 'List webhook lookups',
      description: 'Lists webhook lookups.',
      operationId: 'webhooks-lookup.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhook lookups with webhook lookup details.',
          content: { 'application/json': { schema: resolver(WebhookLookupListSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-lookup',
    describeRoute({
      summary: 'Create webhook lookup',
      description:
        "Creates a webhook lookup. A webhook lookup ties the API caller's REST API app to the subject account (or, if no subject is specified, to the API caller's account). If a webhook event is generated for an event that is tied to the account but not to a particular REST API app (for example, payments initiated with the NVP/SOAP APIs or through the user interface on PayPal.com), those webhook events will treated as if they were intended for the REST API app registered in the webhook lookup instead. Webhook events will then be delivered to any webhooks registered to that REST API app.",
      operationId: 'webhooks-lookup.post',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows webhook lookup details.',
          content: { 'application/json': { schema: resolver(WebhooksLookupSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    describeRoute({
      summary: 'Show webhook lookup details',
      description: 'Shows details for a webhook lookup, by ID.',
      operationId: 'webhooks-lookup.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook lookup details.',
          content: { 'application/json': { schema: resolver(WebhooksLookupSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    validator('param', v.object({ webhook_lookup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/notifications/webhooks-lookup/:webhook_lookup_id',
    describeRoute({
      summary: 'Delete webhook lookup',
      description: 'Deletes a webhook lookup, by ID.',
      operationId: 'webhooks-lookup.delete',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    validator('param', v.object({ webhook_lookup_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/verify-webhook-signature',
    describeRoute({
      summary: 'Verify webhook signature',
      description: 'Verifies a webhook signature.',
      operationId: 'verify-webhook-signature.post',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the verification status.',
          content: {
            'application/json': { schema: resolver(VerifyWebhookSignatureResponseSchema) },
          },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/applications/webhooks',
            'https://uri.paypal.com/services/applications/verify-webhook-signature',
          ],
        },
      ],
      tags: ['verify-webhook-signature'],
    }),
    validator('json', VerifyWebhookSignatureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-event-types',
    describeRoute({
      summary: 'List available events',
      description:
        'Lists available events to which any webhook can subscribe. For a list of supported events, see [Webhook event names](/docs/api/notifications/webhooks/event-names/).',
      operationId: 'webhooks-event-types.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists available events to which any webhook can subscribe.',
          content: { 'application/json': { schema: resolver(EventTypeListSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      tags: ['webhooks-event-types'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events',
    describeRoute({
      summary: 'List event notifications',
      description:
        'Lists webhooks event notifications. Use query parameters to filter the response.',
      operationId: 'webhooks-events.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhooks event notifications.',
          content: { 'application/json': { schema: resolver(EventListSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        start_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        transaction_id: v.optional(v.string()),
        event_type: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/notifications/webhooks-events/:event_id',
    describeRoute({
      summary: 'Show event notification details',
      description: 'Shows details for a webhooks event notification, by ID.',
      operationId: 'webhooks-events.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhooks event notification details.',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'param',
      v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/webhooks-events/:event_id/resend',
    describeRoute({
      summary: 'Resend event notification',
      description:
        'Resends a webhook event notification, by ID. Any pending notifications are not resent.',
      operationId: 'webhooks-events.resend',
      responses: {
        '202': {
          description:
            'A successful request returns the HTTP `202 Accepted` status code and a JSON response body that shows webhook event notification details.',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'param',
      v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }),
    ),
    validator('json', EventResendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/notifications/simulate-event',
    describeRoute({
      summary: 'Simulate webhook event',
      description:
        'Simulates a webhook event. In the JSON request body, specify a sample payload.<br>You need to subscribe to the following webhook events for Pay upon Invoice:<br><table><thead><tr><th>Event</th><th>Trigger</th></tr></thead><tbody><tr><td><code>PAYMENT.CAPTURE.COMPLETED</code></td><td>A payment capture completes.</td></tr><tr><td><code>PAYMENT.CAPTURE.DENIED</code></td><td>A payment capture is denied.</td></tr><tr><td><code>CHECKOUT.PAYMENT-APPROVAL.REVERSED</code></td><td>PayPal reverses a payment capture.</td></tr></tbody></table>',
      operationId: 'simulate-event.post',
      responses: {
        '202': {
          description:
            'A successful request returns the HTTP `202 Accepted` status code and a JSON response body that shows details for the mock event.',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
        default: {
          description: 'The error response.',
          content: { 'application/json': { schema: resolver(Error2Schema) } },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['simulate-event'],
    }),
    validator('json', SimulateEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
