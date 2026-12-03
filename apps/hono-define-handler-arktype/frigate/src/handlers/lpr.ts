import { Hono } from 'hono'
import { putLprReprocessHandler } from '../routes'

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  putLprReprocessHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
