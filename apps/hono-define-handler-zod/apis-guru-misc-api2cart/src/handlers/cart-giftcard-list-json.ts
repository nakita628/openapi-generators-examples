import { Hono } from 'hono'
import { getCartGiftcardListJsonHandler } from '../routes'

export const cartGiftcardListJsonHandler = new Hono().get(
  '/cart.giftcard.list.json',
  getCartGiftcardListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
