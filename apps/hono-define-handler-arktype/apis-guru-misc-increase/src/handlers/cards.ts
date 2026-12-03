import { Hono } from 'hono'
import {
  getCardsHandler,
  postCardsHandler,
  getCardsCardIdHandler,
  patchCardsCardIdHandler,
  getCardsCardIdDetailsHandler,
} from '../routes'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    getCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards',
    postCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id',
    getCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/cards/:card_id',
    patchCardsCardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id/details',
    getCardsCardIdDetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
