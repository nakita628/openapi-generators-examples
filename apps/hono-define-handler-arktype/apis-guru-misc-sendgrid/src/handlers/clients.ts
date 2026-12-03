import { Hono } from 'hono'
import { getClientsStatsHandler, getClientsClientTypeStatsHandler } from '../routes'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    getClientsStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/clients/:client_type/stats',
    getClientsClientTypeStatsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
