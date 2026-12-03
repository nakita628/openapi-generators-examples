import { Hono } from 'hono'
import {
  postGiftsCreateForItemsHandler,
  postGiftsGiftIdCancelHandler,
  postGiftsGiftIdUpdateGiftHandler,
  getGiftsHandler,
  getGiftsGiftIdHandler,
  postGiftsGiftIdClaimHandler,
} from '../routes'

export const giftsHandler = new Hono()
  .post(
    '/gifts/create_for_items',
    postGiftsCreateForItemsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gifts/:gift-id/cancel',
    postGiftsGiftIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gifts/:gift-id/update_gift',
    postGiftsGiftIdUpdateGiftHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifts',
    getGiftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gifts/:gift-id',
    getGiftsGiftIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gifts/:gift-id/claim',
    postGiftsGiftIdClaimHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
