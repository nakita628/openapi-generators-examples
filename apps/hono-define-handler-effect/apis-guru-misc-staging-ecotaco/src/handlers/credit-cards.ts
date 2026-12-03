import { Hono } from 'hono'
import { getCreditCardsHandler, getCreditCardsIdHandler } from '../routes'

export const creditCardsHandler = new Hono()
  .get(
    '/credit_cards',
    getCreditCardsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credit_cards/:id',
    getCreditCardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
