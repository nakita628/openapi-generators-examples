import { Hono } from 'hono'
import { getBusinessCurrentAccountsHandler, headBusinessCurrentAccountsHandler } from '../routes'

export const businessCurrentAccountsHandler = new Hono()
  .get(
    '/business-current-accounts',
    getBusinessCurrentAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/business-current-accounts',
    headBusinessCurrentAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
