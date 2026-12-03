import { Hono } from 'hono'
import { getRecordsFormatHandler } from '../routes'

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  getRecordsFormatHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
