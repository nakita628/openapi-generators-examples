import { Hono } from 'hono'
import { getDataExtractsEventsHandler, getDataExtractsUserDataHandler } from '../routes'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    getDataExtractsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataExtracts/userData',
    getDataExtractsUserDataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
