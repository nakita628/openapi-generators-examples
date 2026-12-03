import { Hono } from 'hono'
import { getCardsHandler, getCardsCardIdHandler } from '../routes'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    getCardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:cardId',
    getCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
