import { Hono } from 'hono'
import { getCopyPadWithoutHistoryHandler, postCopyPadWithoutHistoryHandler } from '../routes'

export const copyPadWithoutHistoryHandler = new Hono()
  .get(
    '/copyPadWithoutHistory',
    getCopyPadWithoutHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/copyPadWithoutHistory',
    postCopyPadWithoutHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
