import { Hono } from 'hono'
import { getRecordingsHandler, getRecordingsIdHandler } from '../routes'

export const recordingsHandler = new Hono()
  .get(
    '/recordings',
    getRecordingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recordings/:id',
    getRecordingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
