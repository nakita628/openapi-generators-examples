import { Hono } from 'hono'
import { postCartGiftcardAddJsonHandler } from '../routes'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  postCartGiftcardAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
