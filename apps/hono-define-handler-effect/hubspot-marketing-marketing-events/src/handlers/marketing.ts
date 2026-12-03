import { Hono } from 'hono'
import {
  getMarketingMarketingEvents202609Handler,
  getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler,
  putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler,
  deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler,
  getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler,
  putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler,
  deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler,
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler,
  postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler,
  postMarketingMarketingEvents202609BatchArchiveHandler,
  postMarketingMarketingEvents202609BatchUpdateHandler,
  postMarketingMarketingEvents202609EventsHandler,
  postMarketingMarketingEvents202609EventsDeleteHandler,
  getMarketingMarketingEvents202609EventsSearchHandler,
  postMarketingMarketingEvents202609EventsUpsertHandler,
  getMarketingMarketingEvents202609EventsExternalEventIdHandler,
  putMarketingMarketingEvents202609EventsExternalEventIdHandler,
  deleteMarketingMarketingEvents202609EventsExternalEventIdHandler,
  patchMarketingMarketingEvents202609EventsExternalEventIdHandler,
  postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler,
  postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler,
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler,
  postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler,
  getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler,
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler,
  getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler,
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler,
  getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler,
  getMarketingMarketingEvents202609AppIdSettingsHandler,
  postMarketingMarketingEvents202609AppIdSettingsHandler,
  getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler,
  getMarketingMarketingEvents202609ObjectIdHandler,
  deleteMarketingMarketingEvents202609ObjectIdHandler,
  patchMarketingMarketingEvents202609ObjectIdHandler,
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler,
  postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler,
} from '../routes'

export const marketingHandler = new Hono()
  .get(
    '/marketing/marketing-events/2026-09',
    getMarketingMarketingEvents202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists',
    getMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    putMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:externalAccountId/:externalEventId/lists/:listId',
    deleteMarketingMarketingEvents202609AssociationsExternalAccountIdExternalEventIdListsListIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists',
    getMarketingMarketingEvents202609AssociationsMarketingEventIdListsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    putMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/marketing/marketing-events/2026-09/associations/:marketingEventId/lists/:listId',
    deleteMarketingMarketingEvents202609AssociationsMarketingEventIdListsListIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/create',
    postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateCreateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/attendance/:externalEventId/:subscriberState/email-create',
    postMarketingMarketingEvents202609AttendanceExternalEventIdSubscriberStateEmailCreateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/archive',
    postMarketingMarketingEvents202609BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/batch/update',
    postMarketingMarketingEvents202609BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/events',
    postMarketingMarketingEvents202609EventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/delete',
    postMarketingMarketingEvents202609EventsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/marketing-events/2026-09/events/search',
    getMarketingMarketingEvents202609EventsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/upsert',
    postMarketingMarketingEvents202609EventsUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    getMarketingMarketingEvents202609EventsExternalEventIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    putMarketingMarketingEvents202609EventsExternalEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    deleteMarketingMarketingEvents202609EventsExternalEventIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/marketing/marketing-events/2026-09/events/:externalEventId',
    patchMarketingMarketingEvents202609EventsExternalEventIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/cancel',
    postMarketingMarketingEvents202609EventsExternalEventIdCancelHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/complete',
    postMarketingMarketingEvents202609EventsExternalEventIdCompleteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/email-upsert',
    postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateEmailUpsertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/events/:externalEventId/:subscriberState/upsert',
    postMarketingMarketingEvents202609EventsExternalEventIdSubscriberStateUpsertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/contacts/:contactIdentifier/breakdown',
    getMarketingMarketingEvents202609ParticipationsContactsContactIdentifierBreakdownHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId',
    getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:externalAccountId/:externalEventId/breakdown',
    getMarketingMarketingEvents202609ParticipationsExternalAccountIdExternalEventIdBreakdownHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId',
    getMarketingMarketingEvents202609ParticipationsMarketingEventIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/participations/:marketingEventId/breakdown',
    getMarketingMarketingEvents202609ParticipationsMarketingEventIdBreakdownHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/marketing-events/2026-09/:appId/settings',
    getMarketingMarketingEvents202609AppIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/:appId/settings',
    postMarketingMarketingEvents202609AppIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/marketing-events/2026-09/:externalEventId/identifiers',
    getMarketingMarketingEvents202609ExternalEventIdIdentifiersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/marketing-events/2026-09/:objectId',
    getMarketingMarketingEvents202609ObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/marketing-events/2026-09/:objectId',
    deleteMarketingMarketingEvents202609ObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/marketing-events/2026-09/:objectId',
    patchMarketingMarketingEvents202609ObjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/create',
    postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/marketing-events/2026-09/:objectId/attendance/:subscriberState/email-create',
    postMarketingMarketingEvents202609ObjectIdAttendanceSubscriberStateEmailCreateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
