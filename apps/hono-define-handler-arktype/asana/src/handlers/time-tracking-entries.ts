import { Hono } from 'hono'
import {
  getTimeTrackingEntriesTimeTrackingEntryGidHandler,
  putTimeTrackingEntriesTimeTrackingEntryGidHandler,
  deleteTimeTrackingEntriesTimeTrackingEntryGidHandler,
  getTimeTrackingEntriesHandler,
} from '../routes'

export const timeTrackingEntriesHandler = new Hono()
  .get(
    '/time_tracking_entries/:time_tracking_entry_gid',
    getTimeTrackingEntriesTimeTrackingEntryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/time_tracking_entries/:time_tracking_entry_gid',
    putTimeTrackingEntriesTimeTrackingEntryGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/time_tracking_entries/:time_tracking_entry_gid',
    deleteTimeTrackingEntriesTimeTrackingEntryGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_tracking_entries',
    getTimeTrackingEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
