import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const businessCurrentAccountsHandler = new Hono()
  .get(
    '/business-current-accounts',
    sValidator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/business-current-accounts',
    sValidator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
