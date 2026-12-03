import { Hono } from 'hono'
import { getPersonalCurrentAccountsHandler, headPersonalCurrentAccountsHandler } from '../routes'

export const personalCurrentAccountsHandler = new Hono()
  .get(
    '/personal-current-accounts',
    getPersonalCurrentAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/personal-current-accounts',
    headPersonalCurrentAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
