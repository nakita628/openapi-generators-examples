import { Hono } from 'hono'
import { getRecordsFieldHandler } from '../routes'

export const recordsHandler = new Hono().get(
  '/records/:field',
  getRecordsFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
