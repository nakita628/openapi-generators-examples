import { Hono } from 'hono'
import { getCaseUpdatesHandler } from '../routes'

export const caseUpdatesHandler = new Hono().get(
  '/caseUpdates',
  getCaseUpdatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
