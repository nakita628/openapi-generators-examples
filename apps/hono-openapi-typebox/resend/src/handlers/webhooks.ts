import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmailSentEventSchema,
  EmailDeliveredEventSchema,
  EmailDeliveryDelayedEventSchema,
  EmailBouncedEventSchema,
  EmailComplainedEventSchema,
  EmailOpenedEventSchema,
  EmailClickedEventSchema,
  EmailFailedEventSchema,
  EmailScheduledEventSchema,
  EmailSuppressedEventSchema,
  EmailReceivedEventSchema,
  ContactCreatedEventSchema,
  ContactUpdatedEventSchema,
  ContactDeletedEventSchema,
  ContactTopicsUpdatedEventSchema,
  DomainCreatedEventSchema,
  DomainUpdatedEventSchema,
  DomainDeletedEventSchema,
  SuppressionAddedEventSchema,
  SuppressionRemovedEventSchema,
  TopicCreatedEventSchema,
  TopicUpdatedEventSchema,
  TopicDeletedEventSchema,
  InboxCreatedEventSchema,
  InboxUpdatedEventSchema,
  InboxDeletedEventSchema,
  InboxThreadCreatedEventSchema,
  InboxEmailReceivedEventSchema,
  InboxEmailSentEventSchema,
  InboxThreadFolderUpdatedEventSchema,
  InboxThreadAssignedEventSchema,
  InboxThreadUnassignedEventSchema,
  InboxThreadLabelsUpdatedEventSchema,
  InboxDraftCreatedEventSchema,
  InboxDraftUpdatedEventSchema,
  InboxDraftSentEventSchema,
  InboxDraftDeletedEventSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const webhooksHandler = new Hono()
  .post(
    '/email.sent',
    describeRoute({
      summary: 'Email sent',
      description:
        "Occurs whenever the API request was successful. Resend will attempt to deliver the message to the recipient's mail server.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailSentEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.delivered',
    describeRoute({
      summary: 'Email delivered',
      description:
        "Occurs whenever Resend successfully delivered the email to the recipient's mail server.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailDeliveredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.delivery_delayed',
    describeRoute({
      summary: 'Email delivery delayed',
      description:
        "Occurs whenever the email couldn't be delivered due to a temporary issue, such as the recipient's inbox being full or the receiving server experiencing a transient issue.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailDeliveryDelayedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.bounced',
    describeRoute({
      summary: 'Email bounced',
      description: "Occurs whenever the recipient's mail server permanently rejected the email.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailBouncedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.complained',
    describeRoute({
      summary: 'Email complained',
      description:
        'Occurs whenever the email was successfully delivered, but the recipient marked it as spam.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailComplainedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.opened',
    describeRoute({
      summary: 'Email opened',
      description:
        'Occurs whenever the recipient opened the email. Requires open tracking to be enabled.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailOpenedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.clicked',
    describeRoute({
      summary: 'Email clicked',
      description:
        'Occurs whenever the recipient clicks on an email link. Requires click tracking to be enabled.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailClickedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.failed',
    describeRoute({
      summary: 'Email failed',
      description:
        'Occurs whenever the email failed to send due to an error such as invalid recipients, API key problems, domain verification issues, email quota limits, or other sending failures.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.scheduled',
    describeRoute({
      summary: 'Email scheduled',
      description: 'Occurs whenever the email is scheduled to be sent.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.suppressed',
    describeRoute({
      summary: 'Email suppressed',
      description:
        "Occurs whenever the email is suppressed by Resend, such as when the recipient's address is on the account-level suppression list.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailSuppressedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email.received',
    describeRoute({
      summary: 'Email received',
      description:
        'Occurs whenever Resend successfully receives an inbound email on a receiving domain.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(EmailReceivedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact.created',
    describeRoute({
      summary: 'Contact created',
      description:
        'Occurs whenever a contact was successfully created. Note: when importing multiple contacts via CSV, this event is not triggered.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(ContactCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact.updated',
    describeRoute({
      summary: 'Contact updated',
      description: 'Occurs whenever a contact was successfully updated.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(ContactUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact.deleted',
    describeRoute({
      summary: 'Contact deleted',
      description: 'Occurs whenever a contact was successfully deleted.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(ContactDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact.topics.updated',
    describeRoute({
      summary: 'Contact topics updated',
      description: "Occurs whenever a contact's topic subscriptions were updated.",
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(ContactTopicsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domain.created',
    describeRoute({
      summary: 'Domain created',
      description: 'Occurs when a domain was successfully created.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(DomainCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domain.updated',
    describeRoute({
      summary: 'Domain updated',
      description: 'Occurs when a domain was successfully updated.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(DomainUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domain.deleted',
    describeRoute({
      summary: 'Domain deleted',
      description: 'Occurs when a domain was successfully deleted.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(DomainDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppression.added',
    describeRoute({
      summary: 'Suppression added',
      description: 'Occurs whenever an email address was added to the suppression list.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(SuppressionAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppression.removed',
    describeRoute({
      summary: 'Suppression removed',
      description: 'Occurs whenever an email address was removed from the suppression list.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(SuppressionRemovedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topic.created',
    describeRoute({
      summary: 'Topic created',
      description: 'Occurs whenever a topic was successfully created.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(TopicCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topic.updated',
    describeRoute({
      summary: 'Topic updated',
      description: 'Occurs whenever a topic was successfully updated.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(TopicUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topic.deleted',
    describeRoute({
      summary: 'Topic deleted',
      description: 'Occurs whenever a topic was successfully deleted.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(TopicDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.created',
    describeRoute({
      summary: 'Inbox created',
      description: 'Occurs whenever an inbox was created.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.updated',
    describeRoute({
      summary: 'Inbox updated',
      description: 'Occurs whenever the settings of an inbox changed.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.deleted',
    describeRoute({
      summary: 'Inbox deleted',
      description: 'Occurs whenever an inbox was deleted. The payload carries only the inbox ID.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.thread.created',
    describeRoute({
      summary: 'Inbox thread created',
      description:
        'Occurs whenever the first email of a thread landed in an inbox, inbound or outbound. The `source` is always `system`, because the email pipeline sends this event, even when the API or an agent sent the email.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxThreadCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.email.received',
    describeRoute({
      summary: 'Inbox email received',
      description:
        'Occurs whenever an inbound email was added to a thread. The `source` is always `system`.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxEmailReceivedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.email.sent',
    describeRoute({
      summary: 'Inbox email sent',
      description:
        'Occurs whenever an outbound email was accepted for delivery and added to a thread. The `source` is always `system`. When the email comes from a draft, `inbox.draft.sent` is also sent, from the send call. The two events come from separate paths, so their delivery order is not fixed.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxEmailSentEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.thread.folder.updated',
    describeRoute({
      summary: 'Inbox thread folder updated',
      description:
        'Occurs whenever a thread moved between folders. Moving a thread to a label can send both this event and `inbox.thread.labels.updated` for the same thread.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxThreadFolderUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.thread.assigned',
    describeRoute({
      summary: 'Inbox thread assigned',
      description: 'Occurs whenever a thread was assigned or reassigned.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxThreadAssignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.thread.unassigned',
    describeRoute({
      summary: 'Inbox thread unassigned',
      description: 'Occurs whenever a thread was unassigned.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxThreadUnassignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.thread.labels.updated',
    describeRoute({
      summary: 'Inbox thread labels updated',
      description:
        'Occurs whenever labels were applied to or removed from a thread. One event lists every label that one request added to or removed from the thread. A request that changes no label sends no event. Deleting a label does not send this event for the threads that had it.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxThreadLabelsUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.draft.created',
    describeRoute({
      summary: 'Inbox draft created',
      description: 'Occurs whenever a draft was created, standalone or reply.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxDraftCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.draft.updated',
    describeRoute({
      summary: 'Inbox draft updated',
      description: 'Occurs whenever a draft was edited.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxDraftUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.draft.sent',
    describeRoute({
      summary: 'Inbox draft sent',
      description:
        'Occurs whenever a draft was sent. This event fires from the send call. `inbox.email.sent` follows once the email is accepted for delivery.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxDraftSentEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox.draft.deleted',
    describeRoute({
      summary: 'Inbox draft deleted',
      description:
        'Occurs whenever a draft was discarded. The draft is already gone, so the payload has no `draft` object.',
      tags: ['Webhook Events'],
      responses: {
        '2XX': { description: 'Return any 2xx status code to acknowledge receipt of the event.' },
      },
    }),
    validator('json', toStandardSchemaV1(InboxDraftDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
