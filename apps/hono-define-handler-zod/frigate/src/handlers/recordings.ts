import { Hono } from 'hono'
import {
  getRecordingsStorageHandler,
  getRecordingsSummaryHandler,
  getRecordingsUnavailableHandler,
  deleteRecordingsStartStartEndEndHandler,
} from '../routes'

export const recordingsHandler = new Hono()
  .get(
    '/recordings/storage',
    getRecordingsStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recordings/summary',
    getRecordingsSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recordings/unavailable',
    getRecordingsUnavailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recordings/start/:start/end/:end',
    deleteRecordingsStartStartEndEndHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
