import { Elysia, t } from 'elysia'
import { InboxRegistrationEntitySchema } from '../../components/schemas'
import { InboxRegistrationsModel } from './model'

export const inboxRegistrations = new Elysia()
  .model({ InboxRegistrationEntity: InboxRegistrationEntitySchema })
  .get('/inbox_registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxRegistrationsModel.GetInboxRegistrationsQuery,
    response: {
      200: InboxRegistrationsModel.GetInboxRegistrationsResponse200,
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
      tags: ['inbox_registrations'],
      summary: 'List Inbox Registrations',
      description: 'List Inbox Registrations',
      operationId: 'GetInboxRegistrations',
    },
  })
