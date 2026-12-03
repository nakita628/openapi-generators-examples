import { Elysia, t } from 'elysia'
import {
  EventListSchema,
  EventList2Schema,
  EventTypeListSchema,
  EventTypeList2Schema,
  WebhookListSchema,
  WebhookList2Schema,
  WebhookLookupListSchema,
  DefinitionsEventTypeListSchema,
  DefinitionsLinkDescriptionListSchema,
  Error2Schema,
  ErrorDetails2Schema,
  ErrorDetailsListSchema,
  EventSchema,
  EventResendSchema,
  EventTypeSchema,
  EventVersionSchema,
  LinkDescriptionSchema,
  LinkDescriptionListSchema,
  PatchSchema,
  PatchRequestSchema,
  ResourceSchema,
  ResourceVersionSchema,
  ResourceVersionsSchema,
  ResourceVersionsListSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureSchema,
  VerifyWebhookSignatureResponseSchema,
  WebhookSchema,
  WebhookIdsSchema,
  WebhookIdsListSchema,
  WebhooksLookupSchema,
  WebhooksLookupListSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    EventList: EventListSchema,
    EventList2: EventList2Schema,
    EventTypeList: EventTypeListSchema,
    EventTypeList2: EventTypeList2Schema,
    WebhookList: WebhookListSchema,
    WebhookList2: WebhookList2Schema,
    WebhookLookupList: WebhookLookupListSchema,
    DefinitionsEventTypeList: DefinitionsEventTypeListSchema,
    DefinitionsLinkDescriptionList: DefinitionsLinkDescriptionListSchema,
    Error2: Error2Schema,
    ErrorDetails2: ErrorDetails2Schema,
    ErrorDetailsList: ErrorDetailsListSchema,
    Event: EventSchema,
    EventResend: EventResendSchema,
    EventType: EventTypeSchema,
    EventVersion: EventVersionSchema,
    LinkDescription: LinkDescriptionSchema,
    LinkDescriptionList: LinkDescriptionListSchema,
    Patch: PatchSchema,
    PatchRequest: PatchRequestSchema,
    Resource: ResourceSchema,
    ResourceVersion: ResourceVersionSchema,
    ResourceVersions: ResourceVersionsSchema,
    ResourceVersionsList: ResourceVersionsListSchema,
    SimulateEvent: SimulateEventSchema,
    VerifyWebhookSignature: VerifyWebhookSignatureSchema,
    VerifyWebhookSignatureResponse: VerifyWebhookSignatureResponseSchema,
    Webhook: WebhookSchema,
    WebhookIds: WebhookIdsSchema,
    WebhookIdsList: WebhookIdsListSchema,
    WebhooksLookup: WebhooksLookupSchema,
    WebhooksLookupList: WebhooksLookupListSchema,
  })
  .get('/v1/notifications/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webhooksListQuery,
    response: { 200: 'WebhookList', default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'List webhooks',
      description: 'Lists webhooks for an app.',
      operationId: 'webhooks.list',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .post('/v1/notifications/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Webhook',
    response: { 201: 'Webhook', default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'Create webhook',
      description: 'Subscribes your webhook listener to events.',
      operationId: 'webhooks.post',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .get('/v1/notifications/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksGetParams,
    response: { 200: 'Webhook', default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'Show webhook details',
      description: 'Shows details for a webhook, by ID.',
      operationId: 'webhooks.get',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .delete('/v1/notifications/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksDeleteParams,
    response: { 204: t.Void(), default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'Delete webhook',
      description: 'Deletes a webhook, by ID.',
      operationId: 'webhooks.delete',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .patch('/v1/notifications/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksUpdateParams,
    body: 'PatchRequest',
    response: { 200: 'Webhook', default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'Update webhook',
      description:
        'Updates a webhook to replace webhook fields with new values. Supports only the `replace` operation. Pass a `json_patch` object with `replace` operation and `path`, which is `/url` for a URL or `/event_types` for events. The `value` is either the URL or a list of events.',
      operationId: 'webhooks.update',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .get('/v1/notifications/webhooks/:webhook_id/event-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.eventTypesListParams,
    response: { 200: 'EventTypeList', default: 'Error2' },
    detail: {
      tags: ['webhooks'],
      summary: 'List event subscriptions for webhook',
      description: 'Lists event subscriptions for a webhook, by ID.',
      operationId: 'event-types.list',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .get('/v1/notifications/webhooks-lookup', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebhookLookupList', default: 'Error2' },
    detail: {
      tags: ['webhooks-lookup'],
      summary: 'List webhook lookups',
      description: 'Lists webhook lookups.',
      operationId: 'webhooks-lookup.list',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .post('/v1/notifications/webhooks-lookup', () => { throw new Error('Not implemented') }, {
    response: { 201: 'WebhooksLookup', default: 'Error2' },
    detail: {
      tags: ['webhooks-lookup'],
      summary: 'Create webhook lookup',
      description:
        "Creates a webhook lookup. A webhook lookup ties the API caller's REST API app to the subject account (or, if no subject is specified, to the API caller's account). If a webhook event is generated for an event that is tied to the account but not to a particular REST API app (for example, payments initiated with the NVP/SOAP APIs or through the user interface on PayPal.com), those webhook events will treated as if they were intended for the REST API app registered in the webhook lookup instead. Webhook events will then be delivered to any webhooks registered to that REST API app.",
      operationId: 'webhooks-lookup.post',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .get('/v1/notifications/webhooks-lookup/:webhook_lookup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksLookupGetParams,
    response: { 200: 'WebhooksLookup', default: 'Error2' },
    detail: {
      tags: ['webhooks-lookup'],
      summary: 'Show webhook lookup details',
      description: 'Shows details for a webhook lookup, by ID.',
      operationId: 'webhooks-lookup.get',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .delete('/v1/notifications/webhooks-lookup/:webhook_lookup_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksLookupDeleteParams,
    response: { 204: t.Void(), default: 'Error2' },
    detail: {
      tags: ['webhooks-lookup'],
      summary: 'Delete webhook lookup',
      description: 'Deletes a webhook lookup, by ID.',
      operationId: 'webhooks-lookup.delete',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .post('/v1/notifications/verify-webhook-signature', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyWebhookSignature',
    response: { 200: 'VerifyWebhookSignatureResponse', default: 'Error2' },
    detail: {
      tags: ['verify-webhook-signature'],
      summary: 'Verify webhook signature',
      description: 'Verifies a webhook signature.',
      operationId: 'verify-webhook-signature.post',
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/applications/webhooks',
            'https://uri.paypal.com/services/applications/verify-webhook-signature',
          ],
        },
      ],
    },
  })
  .get('/v1/notifications/webhooks-event-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EventTypeList', default: 'Error2' },
    detail: {
      tags: ['webhooks-event-types'],
      summary: 'List available events',
      description:
        'Lists available events to which any webhook can subscribe. For a list of supported events, see [Webhook event names](/docs/api/notifications/webhooks/event-names/).',
      operationId: 'webhooks-event-types.list',
    },
  })
  .get('/v1/notifications/webhooks-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webhooksEventsListQuery,
    response: { 200: 'EventList', default: 'Error2' },
    detail: {
      tags: ['webhooks-events'],
      summary: 'List event notifications',
      description:
        'Lists webhooks event notifications. Use query parameters to filter the response.',
      operationId: 'webhooks-events.list',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .get('/v1/notifications/webhooks-events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksEventsGetParams,
    response: { 200: 'Event', default: 'Error2' },
    detail: {
      tags: ['webhooks-events'],
      summary: 'Show event notification details',
      description: 'Shows details for a webhooks event notification, by ID.',
      operationId: 'webhooks-events.get',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .post('/v1/notifications/webhooks-events/:event_id/resend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksEventsResendParams,
    body: 'EventResend',
    response: { 202: 'Event', default: 'Error2' },
    detail: {
      tags: ['webhooks-events'],
      summary: 'Resend event notification',
      description:
        'Resends a webhook event notification, by ID. Any pending notifications are not resent.',
      operationId: 'webhooks-events.resend',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
  .post('/v1/notifications/simulate-event', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateEvent',
    response: { 202: 'Event', default: 'Error2' },
    detail: {
      tags: ['simulate-event'],
      summary: 'Simulate webhook event',
      description:
        'Simulates a webhook event. In the JSON request body, specify a sample payload.<br>You need to subscribe to the following webhook events for Pay upon Invoice:<br><table><thead><tr><th>Event</th><th>Trigger</th></tr></thead><tbody><tr><td><code>PAYMENT.CAPTURE.COMPLETED</code></td><td>A payment capture completes.</td></tr><tr><td><code>PAYMENT.CAPTURE.DENIED</code></td><td>A payment capture is denied.</td></tr><tr><td><code>CHECKOUT.PAYMENT-APPROVAL.REVERSED</code></td><td>PayPal reverses a payment capture.</td></tr></tbody></table>',
      operationId: 'simulate-event.post',
      security: [{ Oauth2: ['https://uri.paypal.com/services/applications/webhooks'] }],
    },
  })
