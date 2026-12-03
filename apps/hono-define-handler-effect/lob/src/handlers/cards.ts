import { Hono } from 'hono'
import {
  getCardsHandler,
  postCardsHandler,
  getCardsCardIdHandler,
  postCardsCardIdHandler,
  deleteCardsCardIdHandler,
  getCardsCardIdOrdersHandler,
  postCardsCardIdOrdersHandler,
} from '../routes'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    getCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards',
    postCardsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id',
    getCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id',
    postCardsCardIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:card_id',
    deleteCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:card_id/orders',
    getCardsCardIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:card_id/orders',
    postCardsCardIdOrdersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
