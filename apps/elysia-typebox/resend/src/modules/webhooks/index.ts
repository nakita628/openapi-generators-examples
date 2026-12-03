import { Elysia, t } from 'elysia'
import {
  ContactCreatedEventSchema,
  ContactDeletedEventSchema,
  ContactEventDataSchema,
  ContactTopicsEventDataSchema,
  ContactTopicsUpdatedEventSchema,
  ContactUpdatedEventSchema,
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  DomainCreatedEventSchema,
  DomainDeletedEventSchema,
  DomainEventDataSchema,
  DomainUpdatedEventSchema,
  EmailBouncedEventSchema,
  EmailBouncedEventDataSchema,
  EmailClickedEventSchema,
  EmailClickedEventDataSchema,
  EmailComplainedEventSchema,
  EmailDeliveredEventSchema,
  EmailDeliveryDelayedEventSchema,
  EmailFailedEventSchema,
  EmailFailedEventDataSchema,
  EmailOpenedEventSchema,
  EmailReceivedEventSchema,
  EmailReceivedEventDataSchema,
  EmailScheduledEventSchema,
  EmailSentEventSchema,
  EmailSuppressedEventSchema,
  EmailSuppressedEventDataSchema,
  GetWebhookEventResponseSchema,
  GetWebhookResponseSchema,
  InboxSchema,
  InboxCreatedEventSchema,
  InboxDeletedEventSchema,
  InboxDeletedEventDataSchema,
  InboxDraftAttachmentSchema,
  InboxDraftCreatedEventSchema,
  InboxDraftDeletedEventSchema,
  InboxDraftEventDataSchema,
  InboxDraftSentEventSchema,
  InboxDraftSentEventDataSchema,
  InboxDraftUpdatedEventSchema,
  InboxEmailReceivedEventSchema,
  InboxEmailSentEventSchema,
  InboxEventDataSchema,
  InboxEventDraftSchema,
  InboxEventEmailSchema,
  InboxEventEmailAttachmentSchema,
  InboxEventSourceSchema,
  InboxThreadAssignedEventSchema,
  InboxThreadAssignedEventDataSchema,
  InboxThreadCreatedEventSchema,
  InboxThreadEmailEventDataSchema,
  InboxThreadFolderUpdatedEventSchema,
  InboxThreadFolderUpdatedEventDataSchema,
  InboxThreadLabelSchema,
  InboxThreadLabelsUpdatedEventSchema,
  InboxThreadLabelsUpdatedEventDataSchema,
  InboxThreadSummarySchema,
  InboxThreadUnassignedEventSchema,
  InboxThreadUnassignedEventDataSchema,
  InboxUpdatedEventSchema,
  ListWebhookEventAttemptsResponseSchema,
  ListWebhookEventsResponseSchema,
  ListWebhooksResponseSchema,
  OutboundEmailEventDataSchema,
  ReplayWebhookEventResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  SuppressionAddedEventSchema,
  SuppressionEventDataSchema,
  SuppressionRemovedEventSchema,
  TopicCreatedEventSchema,
  TopicDeletedEventSchema,
  TopicEventDataSchema,
  TopicUpdatedEventSchema,
  UpdateWebhookRequestSchema,
  UpdateWebhookResponseSchema,
  WebhookDomainRecordSchema,
  WebhookEventAttachmentSchema,
  WebhookEventBounceSchema,
  WebhookEventClickSchema,
  WebhookEventFailedSchema,
  WebhookEventSuppressedSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ContactCreatedEvent: ContactCreatedEventSchema,
    ContactDeletedEvent: ContactDeletedEventSchema,
    ContactEventData: ContactEventDataSchema,
    ContactTopicsEventData: ContactTopicsEventDataSchema,
    ContactTopicsUpdatedEvent: ContactTopicsUpdatedEventSchema,
    ContactUpdatedEvent: ContactUpdatedEventSchema,
    CreateWebhookRequest: CreateWebhookRequestSchema,
    CreateWebhookResponse: CreateWebhookResponseSchema,
    DeleteWebhookResponse: DeleteWebhookResponseSchema,
    DomainCreatedEvent: DomainCreatedEventSchema,
    DomainDeletedEvent: DomainDeletedEventSchema,
    DomainEventData: DomainEventDataSchema,
    DomainUpdatedEvent: DomainUpdatedEventSchema,
    EmailBouncedEvent: EmailBouncedEventSchema,
    EmailBouncedEventData: EmailBouncedEventDataSchema,
    EmailClickedEvent: EmailClickedEventSchema,
    EmailClickedEventData: EmailClickedEventDataSchema,
    EmailComplainedEvent: EmailComplainedEventSchema,
    EmailDeliveredEvent: EmailDeliveredEventSchema,
    EmailDeliveryDelayedEvent: EmailDeliveryDelayedEventSchema,
    EmailFailedEvent: EmailFailedEventSchema,
    EmailFailedEventData: EmailFailedEventDataSchema,
    EmailOpenedEvent: EmailOpenedEventSchema,
    EmailReceivedEvent: EmailReceivedEventSchema,
    EmailReceivedEventData: EmailReceivedEventDataSchema,
    EmailScheduledEvent: EmailScheduledEventSchema,
    EmailSentEvent: EmailSentEventSchema,
    EmailSuppressedEvent: EmailSuppressedEventSchema,
    EmailSuppressedEventData: EmailSuppressedEventDataSchema,
    GetWebhookEventResponse: GetWebhookEventResponseSchema,
    GetWebhookResponse: GetWebhookResponseSchema,
    Inbox: InboxSchema,
    InboxCreatedEvent: InboxCreatedEventSchema,
    InboxDeletedEvent: InboxDeletedEventSchema,
    InboxDeletedEventData: InboxDeletedEventDataSchema,
    InboxDraftAttachment: InboxDraftAttachmentSchema,
    InboxDraftCreatedEvent: InboxDraftCreatedEventSchema,
    InboxDraftDeletedEvent: InboxDraftDeletedEventSchema,
    InboxDraftEventData: InboxDraftEventDataSchema,
    InboxDraftSentEvent: InboxDraftSentEventSchema,
    InboxDraftSentEventData: InboxDraftSentEventDataSchema,
    InboxDraftUpdatedEvent: InboxDraftUpdatedEventSchema,
    InboxEmailReceivedEvent: InboxEmailReceivedEventSchema,
    InboxEmailSentEvent: InboxEmailSentEventSchema,
    InboxEventData: InboxEventDataSchema,
    InboxEventDraft: InboxEventDraftSchema,
    InboxEventEmail: InboxEventEmailSchema,
    InboxEventEmailAttachment: InboxEventEmailAttachmentSchema,
    InboxEventSource: InboxEventSourceSchema,
    InboxThreadAssignedEvent: InboxThreadAssignedEventSchema,
    InboxThreadAssignedEventData: InboxThreadAssignedEventDataSchema,
    InboxThreadCreatedEvent: InboxThreadCreatedEventSchema,
    InboxThreadEmailEventData: InboxThreadEmailEventDataSchema,
    InboxThreadFolderUpdatedEvent: InboxThreadFolderUpdatedEventSchema,
    InboxThreadFolderUpdatedEventData: InboxThreadFolderUpdatedEventDataSchema,
    InboxThreadLabel: InboxThreadLabelSchema,
    InboxThreadLabelsUpdatedEvent: InboxThreadLabelsUpdatedEventSchema,
    InboxThreadLabelsUpdatedEventData: InboxThreadLabelsUpdatedEventDataSchema,
    InboxThreadSummary: InboxThreadSummarySchema,
    InboxThreadUnassignedEvent: InboxThreadUnassignedEventSchema,
    InboxThreadUnassignedEventData: InboxThreadUnassignedEventDataSchema,
    InboxUpdatedEvent: InboxUpdatedEventSchema,
    ListWebhookEventAttemptsResponse: ListWebhookEventAttemptsResponseSchema,
    ListWebhookEventsResponse: ListWebhookEventsResponseSchema,
    ListWebhooksResponse: ListWebhooksResponseSchema,
    OutboundEmailEventData: OutboundEmailEventDataSchema,
    ReplayWebhookEventResponse: ReplayWebhookEventResponseSchema,
    RotateWebhookSigningSecretResponse: RotateWebhookSigningSecretResponseSchema,
    SuppressionAddedEvent: SuppressionAddedEventSchema,
    SuppressionEventData: SuppressionEventDataSchema,
    SuppressionRemovedEvent: SuppressionRemovedEventSchema,
    TopicCreatedEvent: TopicCreatedEventSchema,
    TopicDeletedEvent: TopicDeletedEventSchema,
    TopicEventData: TopicEventDataSchema,
    TopicUpdatedEvent: TopicUpdatedEventSchema,
    UpdateWebhookRequest: UpdateWebhookRequestSchema,
    UpdateWebhookResponse: UpdateWebhookResponseSchema,
    WebhookDomainRecord: WebhookDomainRecordSchema,
    WebhookEventAttachment: WebhookEventAttachmentSchema,
    WebhookEventBounce: WebhookEventBounceSchema,
    WebhookEventClick: WebhookEventClickSchema,
    WebhookEventFailed: WebhookEventFailedSchema,
    WebhookEventSuppressed: WebhookEventSuppressedSchema,
  })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.webhooksListQuery,
    response: { 200: 'ListWebhooksResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhooks',
      operationId: 'webhooks/list',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateWebhookRequest',
    response: { 201: 'CreateWebhookResponse' },
    detail: { tags: ['Webhooks'], summary: 'Create a new webhook', operationId: 'webhooks/create' },
  })
  .get('/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksGetParams,
    response: { 200: 'GetWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook',
      operationId: 'webhooks/get',
    },
  })
  .delete('/webhooks/:webhook_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksRemoveParams,
    response: { 200: 'DeleteWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Remove an existing webhook',
      operationId: 'webhooks/remove',
    },
  })
  .patch('/webhooks/:webhook_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksUpdateParams,
    body: 'UpdateWebhookRequest',
    response: { 200: 'UpdateWebhookResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update an existing webhook',
      operationId: 'webhooks/update',
    },
  })
  .post('/webhooks/:webhook_id/signing-secret/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksRotateSigningSecretParams,
    response: { 200: 'RotateWebhookSigningSecretResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Rotate a webhook signing secret',
      description:
        'Generates a new signing secret for the webhook and returns it. Payloads delivered after the rotation are signed with the new secret. The previous secret keeps verifying payloads for 24 hours, so both secrets are accepted during that window. A webhook that does not exist or was removed returns a 404 not_found.',
      operationId: 'webhooks/rotate-signing-secret',
    },
  })
  .get('/webhooks/:webhook_id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksListEventsParams,
    query: WebhooksModel.webhooksListEventsQuery,
    response: { 200: 'ListWebhookEventsResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook events',
      operationId: 'webhooks/list-events',
    },
  })
  .get('/webhooks/:webhook_id/events/:event_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksGetEventParams,
    response: { 200: 'GetWebhookEventResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a single webhook event',
      operationId: 'webhooks/get-event',
    },
  })
  .post('/webhooks/:webhook_id/events/:event_id/replay', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksReplayEventParams,
    response: { 200: 'ReplayWebhookEventResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Replay a webhook event',
      description:
        'Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.',
      operationId: 'webhooks/replay-event',
    },
  })
  .get('/webhooks/:webhook_id/events/:event_id/attempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.webhooksListEventAttemptsParams,
    query: WebhooksModel.webhooksListEventAttemptsQuery,
    response: { 200: 'ListWebhookEventAttemptsResponse' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Retrieve a list of webhook event attempts',
      operationId: 'webhooks/list-event-attempts',
    },
  })
  .post('/webhooks/email.sent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailSentEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email sent',
      description:
        "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server.",
      operationId: 'postWebhooksEmail.sent',
    },
  })
  .post('/webhooks/email.delivered', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailDeliveredEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email delivered',
      description:
        "Occurs whenever Resend successfully delivered the email to the recipient's mail server.",
      operationId: 'postWebhooksEmail.delivered',
    },
  })
  .post('/webhooks/email.delivery_delayed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailDeliveryDelayedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email delivery delayed',
      description:
        "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue.",
      operationId: 'postWebhooksEmail.delivery_delayed',
    },
  })
  .post('/webhooks/email.bounced', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailBouncedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email bounced',
      description: "Occurs whenever the recipient's mail server permanently rejected the email.",
      operationId: 'postWebhooksEmail.bounced',
    },
  })
  .post('/webhooks/email.complained', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailComplainedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email complained',
      description:
        'Occurs whenever the email was successfully delivered, but the recipient marked it as spam.',
      operationId: 'postWebhooksEmail.complained',
    },
  })
  .post('/webhooks/email.opened', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailOpenedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email opened',
      description:
        'Occurs whenever the recipient opened the email. Requires open tracking to be enabled.',
      operationId: 'postWebhooksEmail.opened',
    },
  })
  .post('/webhooks/email.clicked', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailClickedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email clicked',
      description:
        'Occurs whenever the recipient clicks on an email link. Requires click tracking to be enabled.',
      operationId: 'postWebhooksEmail.clicked',
    },
  })
  .post('/webhooks/email.failed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailFailedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email failed',
      description:
        'Occurs whenever the email failed to send due to an error such as invalid recipients, API key problems, domain verification issues, email quota limits, or other sending failures.',
      operationId: 'postWebhooksEmail.failed',
    },
  })
  .post('/webhooks/email.scheduled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailScheduledEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email scheduled',
      description: 'Occurs whenever the email is scheduled to be sent.',
      operationId: 'postWebhooksEmail.scheduled',
    },
  })
  .post('/webhooks/email.suppressed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailSuppressedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email suppressed',
      description:
        "Occurs whenever the email is suppressed by Resend, such as when the recipient's address is on the account-level suppression list.",
      operationId: 'postWebhooksEmail.suppressed',
    },
  })
  .post('/webhooks/email.received', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailReceivedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Email received',
      description:
        'Occurs whenever Resend successfully receives an inbound email on a receiving domain.',
      operationId: 'postWebhooksEmail.received',
    },
  })
  .post('/webhooks/contact.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Contact created',
      description:
        'Occurs whenever a contact was successfully created. Note: when importing multiple contacts via CSV, this event is not triggered.',
      operationId: 'postWebhooksContact.created',
    },
  })
  .post('/webhooks/contact.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Contact updated',
      description: 'Occurs whenever a contact was successfully updated.',
      operationId: 'postWebhooksContact.updated',
    },
  })
  .post('/webhooks/contact.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactDeletedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Contact deleted',
      description: 'Occurs whenever a contact was successfully deleted.',
      operationId: 'postWebhooksContact.deleted',
    },
  })
  .post('/webhooks/contact.topics.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ContactTopicsUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Contact topics updated',
      description: "Occurs whenever a contact's topic subscriptions were updated.",
      operationId: 'postWebhooksContact.topics.updated',
    },
  })
  .post('/webhooks/domain.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Domain created',
      description: 'Occurs when a domain was successfully created.',
      operationId: 'postWebhooksDomain.created',
    },
  })
  .post('/webhooks/domain.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Domain updated',
      description: 'Occurs when a domain was successfully updated.',
      operationId: 'postWebhooksDomain.updated',
    },
  })
  .post('/webhooks/domain.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DomainDeletedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Domain deleted',
      description: 'Occurs when a domain was successfully deleted.',
      operationId: 'postWebhooksDomain.deleted',
    },
  })
  .post('/webhooks/suppression.added', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuppressionAddedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Suppression added',
      description: 'Occurs whenever an email address was added to the suppression list.',
      operationId: 'postWebhooksSuppression.added',
    },
  })
  .post('/webhooks/suppression.removed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuppressionRemovedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Suppression removed',
      description: 'Occurs whenever an email address was removed from the suppression list.',
      operationId: 'postWebhooksSuppression.removed',
    },
  })
  .post('/webhooks/topic.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopicCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Topic created',
      description: 'Occurs whenever a topic was successfully created.',
      operationId: 'postWebhooksTopic.created',
    },
  })
  .post('/webhooks/topic.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopicUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Topic updated',
      description: 'Occurs whenever a topic was successfully updated.',
      operationId: 'postWebhooksTopic.updated',
    },
  })
  .post('/webhooks/topic.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TopicDeletedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Topic deleted',
      description: 'Occurs whenever a topic was successfully deleted.',
      operationId: 'postWebhooksTopic.deleted',
    },
  })
  .post('/webhooks/inbox.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox created',
      description: 'Occurs whenever an inbox was created.',
      operationId: 'postWebhooksInbox.created',
    },
  })
  .post('/webhooks/inbox.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox updated',
      description: 'Occurs whenever the settings of an inbox changed.',
      operationId: 'postWebhooksInbox.updated',
    },
  })
  .post('/webhooks/inbox.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxDeletedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox deleted',
      description: 'Occurs whenever an inbox was deleted. The payload carries only the inbox ID.',
      operationId: 'postWebhooksInbox.deleted',
    },
  })
  .post('/webhooks/inbox.thread.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxThreadCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox thread created',
      description:
        'Occurs whenever the first email of a thread landed in an inbox, inbound or outbound. The `source` is always `system`, because the email pipeline sends this event, even when the API or an agent sent the email.',
      operationId: 'postWebhooksInbox.thread.created',
    },
  })
  .post('/webhooks/inbox.email.received', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxEmailReceivedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox email received',
      description:
        'Occurs whenever an inbound email was added to a thread. The `source` is always `system`.',
      operationId: 'postWebhooksInbox.email.received',
    },
  })
  .post('/webhooks/inbox.email.sent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxEmailSentEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox email sent',
      description:
        'Occurs whenever an outbound email was accepted for delivery and added to a thread. The `source` is always `system`. When the email comes from a draft, `inbox.draft.sent` is also sent, from the send call. The two events come from separate paths, so their delivery order is not fixed.',
      operationId: 'postWebhooksInbox.email.sent',
    },
  })
  .post('/webhooks/inbox.thread.folder.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxThreadFolderUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox thread folder updated',
      description:
        'Occurs whenever a thread moved between folders. Moving a thread to a label can send both this event and `inbox.thread.labels.updated` for the same thread.',
      operationId: 'postWebhooksInbox.thread.folder.updated',
    },
  })
  .post('/webhooks/inbox.thread.assigned', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxThreadAssignedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox thread assigned',
      description: 'Occurs whenever a thread was assigned or reassigned.',
      operationId: 'postWebhooksInbox.thread.assigned',
    },
  })
  .post('/webhooks/inbox.thread.unassigned', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxThreadUnassignedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox thread unassigned',
      description: 'Occurs whenever a thread was unassigned.',
      operationId: 'postWebhooksInbox.thread.unassigned',
    },
  })
  .post('/webhooks/inbox.thread.labels.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxThreadLabelsUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox thread labels updated',
      description:
        'Occurs whenever labels were applied to or removed from a thread. One event lists every label that one request added to or removed from the thread. A request that changes no label sends no event. Deleting a label does not send this event for the threads that had it.',
      operationId: 'postWebhooksInbox.thread.labels.updated',
    },
  })
  .post('/webhooks/inbox.draft.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxDraftCreatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox draft created',
      description: 'Occurs whenever a draft was created, standalone or reply.',
      operationId: 'postWebhooksInbox.draft.created',
    },
  })
  .post('/webhooks/inbox.draft.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxDraftUpdatedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox draft updated',
      description: 'Occurs whenever a draft was edited.',
      operationId: 'postWebhooksInbox.draft.updated',
    },
  })
  .post('/webhooks/inbox.draft.sent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxDraftSentEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox draft sent',
      description:
        'Occurs whenever a draft was sent. This event fires from the send call. `inbox.email.sent` follows once the email is accepted for delivery.',
      operationId: 'postWebhooksInbox.draft.sent',
    },
  })
  .post('/webhooks/inbox.draft.deleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InboxDraftDeletedEvent',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Webhook Events'],
      summary: 'Inbox draft deleted',
      description:
        'Occurs whenever a draft was discarded. The draft is already gone, so the payload has no `draft` object.',
      operationId: 'postWebhooksInbox.draft.deleted',
    },
  })
