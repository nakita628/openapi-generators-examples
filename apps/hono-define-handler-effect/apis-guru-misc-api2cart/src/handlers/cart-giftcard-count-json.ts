import { Hono } from 'hono'
import { getCartGiftcardCountJsonHandler } from '../routes'

export const cartGiftcardCountJsonHandler = new Hono().get(
  '/cart.giftcard.count.json',
  getCartGiftcardCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
