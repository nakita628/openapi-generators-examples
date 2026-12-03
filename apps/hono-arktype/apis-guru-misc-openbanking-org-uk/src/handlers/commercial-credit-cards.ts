import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commercialCreditCardsHandler = new Hono()
  .get(
    '/commercial-credit-cards',
    sValidator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/commercial-credit-cards',
    sValidator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
