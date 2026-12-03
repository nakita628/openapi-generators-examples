import { Hono } from 'hono'
import {
  postConversationsSchedulesHandler,
  postConversationsSearchesHandler,
  getConversationsStatusesHandler,
  getConversationsIDHandler,
  getConversationsIDMessagesHandler,
  postConversationsIDMessagesHandler,
  postConversationsIDSchedulesHandler,
  postConversationsIDSearchesHandler,
  getConversationsIDStatusesHandler,
  patchConversationsIDStatusesHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/schedules',
    postConversationsSchedulesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/searches',
    postConversationsSearchesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/statuses',
    getConversationsStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:ID',
    getConversationsIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:ID/messages',
    getConversationsIDMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:ID/messages',
    postConversationsIDMessagesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:ID/schedules',
    postConversationsIDSchedulesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:ID/searches',
    postConversationsIDSearchesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:ID/statuses',
    getConversationsIDStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/conversations/:ID/statuses',
    patchConversationsIDStatusesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
