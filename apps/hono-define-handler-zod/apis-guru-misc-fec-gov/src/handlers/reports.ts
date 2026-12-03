import { Hono } from 'hono'
import { getReportsEntityTypeIndexHandler } from '../routes'

export const reportsHandler = new Hono().get(
  '/reports/:entity_type/',
  getReportsEntityTypeIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
