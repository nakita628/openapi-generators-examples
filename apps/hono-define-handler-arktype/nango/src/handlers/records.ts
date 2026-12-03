import { Hono } from 'hono'
import { getRecordsHandler, patchRecordsPruneHandler } from '../routes'

export const recordsHandler = new Hono()
  .get(
    '/records',
    getRecordsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/records/prune',
    patchRecordsPruneHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
