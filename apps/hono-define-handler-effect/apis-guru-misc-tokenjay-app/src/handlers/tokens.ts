import { Hono } from 'hono'
import {
  getTokensCheckTokenIdTokenNameHandler,
  getTokensListBlockedHandler,
  getTokensListGenuineHandler,
  getTokensPricesAllHandler,
  getTokensPricesTokenIdHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens/check/:tokenId/:tokenName',
    getTokensCheckTokenIdTokenNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/listBlocked',
    getTokensListBlockedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/listGenuine',
    getTokensListGenuineHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/prices/all',
    getTokensPricesAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/prices/:tokenId',
    getTokensPricesTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
