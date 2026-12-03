import { Hono } from 'hono'
import {
  getConsumptionHistoryAccountHandler,
  getConsumptionHistoryProjectsHandler,
} from '../routes'

export const consumptionHistoryHandler = new Hono()
  .get(
    '/consumption_history/account',
    getConsumptionHistoryAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/consumption_history/projects',
    getConsumptionHistoryProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
