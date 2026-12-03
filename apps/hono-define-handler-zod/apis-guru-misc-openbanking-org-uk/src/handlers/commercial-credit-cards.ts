import { Hono } from 'hono'
import { getCommercialCreditCardsHandler, headCommercialCreditCardsHandler } from '../routes'

export const commercialCreditCardsHandler = new Hono()
  .get(
    '/commercial-credit-cards',
    getCommercialCreditCardsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/commercial-credit-cards',
    headCommercialCreditCardsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
