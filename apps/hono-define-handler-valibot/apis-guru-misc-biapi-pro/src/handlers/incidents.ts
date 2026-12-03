import { Hono } from 'hono'
import { getIncidentsHandler } from '../routes'

export const incidentsHandler = new Hono().get(
  '/incidents',
  getIncidentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
