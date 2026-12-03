import { Hono } from 'hono'
import { getCorrectionSearchHandler } from '../routes'

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  getCorrectionSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
