import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookListSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anchor_type: Schema.Literals(['APPLICATION', 'ACCOUNT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('APPLICATION')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeListSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookLookupListSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhooksLookupSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhooksLookupSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-lookup'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_lookup_id: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VerifyWebhookSignatureResponseSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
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
    validator('json', Schema.toStandardSchemaV1(VerifyWebhookSignatureSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventTypeListSchema)),
            },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventListSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          transaction_id: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['webhooks-events'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventResendSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
        },
        default: {
          description: 'The error response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error2Schema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
      tags: ['simulate-event'],
    }),
    validator('json', Schema.toStandardSchemaV1(SimulateEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
