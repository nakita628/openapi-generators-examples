import { Hono } from 'hono'
import {
  getSuperfundsHandler,
  postSuperfundsHandler,
  getSuperfundsSuperFundIDHandler,
  postSuperfundsSuperFundIDHandler,
} from '../routes'

export const superfundsHandler = new Hono()
  .get(
    '/Superfunds',
    getSuperfundsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Superfunds',
    postSuperfundsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Superfunds/:SuperFundID',
    getSuperfundsSuperFundIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Superfunds/:SuperFundID',
    postSuperfundsSuperFundIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
