import { Hono } from 'hono'
import { getSummaryHandler } from '../routes'

export const summaryHandler = new Hono().get(
  '/summary',
  getSummaryHandler(async (c) => { throw new Error('Not implemented') }),
)
