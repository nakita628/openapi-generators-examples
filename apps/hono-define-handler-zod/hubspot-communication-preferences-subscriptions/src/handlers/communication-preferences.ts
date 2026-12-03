import { Hono } from 'hono'
import {
  getCommunicationPreferences202609DefinitionsHandler,
  postCommunicationPreferences202609StatusesBatchReadHandler,
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllHandler,
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadHandler,
  postCommunicationPreferences202609StatusesBatchWriteHandler,
  getCommunicationPreferences202609StatusesSubscriberIdStringHandler,
  postCommunicationPreferences202609StatusesSubscriberIdStringHandler,
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler,
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler,
} from '../routes'

export const communicationPreferencesHandler = new Hono()
  .get(
    '/communication-preferences/2026-09/definitions',
    getCommunicationPreferences202609DefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/read',
    postCommunicationPreferences202609StatusesBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    postCommunicationPreferences202609StatusesBatchUnsubscribeAllHandler(
      async (c, { query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadHandler(
      async (c, { query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/write',
    postCommunicationPreferences202609StatusesBatchWriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    getCommunicationPreferences202609StatusesSubscriberIdStringHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    postCommunicationPreferences202609StatusesSubscriberIdStringHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
