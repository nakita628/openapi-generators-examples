import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commercialCreditCardsHandler = new Hono()
  .get(
    '/commercial-credit-cards',
    sValidator(
      'header',
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/commercial-credit-cards',
    sValidator(
      'header',
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
