import { Hono } from 'hono'
import {
  getStromkontoBalancesHandler,
  getStromkontoChoicesHandler,
  postStromkontoLoginHandler,
  postStromkontoPrepareTransactionHandler,
  postStromkontoRegisterHandler,
} from '../routes'

export const stromkontoHandler = new Hono()
  .get(
    '/stromkonto/balances',
    getStromkontoBalancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stromkonto/choices',
    getStromkontoChoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stromkonto/login',
    postStromkontoLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stromkonto/prepareTransaction',
    postStromkontoPrepareTransactionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stromkonto/register',
    postStromkontoRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
