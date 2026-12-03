import { Elysia, t } from 'elysia'
import { InboxRecipientEntitySchema } from '../../components/schemas'
import { InboxRecipientsModel } from './model'

export const inboxRecipients = new Elysia()
  .model({ InboxRecipientEntity: InboxRecipientEntitySchema })
  .get('/inbox_recipients', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxRecipientsModel.GetInboxRecipientsQuery,
    response: {
      200: InboxRecipientsModel.GetInboxRecipientsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['inbox_recipients'],
      summary: 'List Inbox Recipients',
      description: 'List Inbox Recipients',
      operationId: 'GetInboxRecipients',
    },
  })
  .post('/inbox_recipients', ({ body }) => { throw new Error('Not implemented') }, {
    body: InboxRecipientsModel.PostInboxRecipientsBody,
    response: {
      201: 'InboxRecipientEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['inbox_recipients'],
      summary: 'Create Inbox Recipient',
      description: 'Create Inbox Recipient',
      operationId: 'PostInboxRecipients',
    },
  })
