import { Hono } from 'hono'
import {
  getWaitlistEntriesHandler,
  postWaitlistEntriesHandler,
  deleteWaitlistEntriesWaitlistEntryIdHandler,
  postWaitlistEntriesWaitlistEntryIdInviteHandler,
  postWaitlistEntriesWaitlistEntryIdRejectHandler,
} from '../routes'

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    getWaitlistEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/waitlist_entries',
    postWaitlistEntriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    deleteWaitlistEntriesWaitlistEntryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    postWaitlistEntriesWaitlistEntryIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    postWaitlistEntriesWaitlistEntryIdRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
