import { Hono } from 'hono'
import { getInternalNetmonCorrelationHandler } from '../routes'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  getInternalNetmonCorrelationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
