import { Hono } from 'hono'
import {
  postAdvancedAuctionItemsGetHandler,
  postAdvancedAuctionItemsSubmitHandler,
} from '../routes'

export const advancedAuctionHandler = new Hono()
  .post(
    '/advanced_auction/items/get',
    postAdvancedAuctionItemsGetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advanced_auction/items/submit',
    postAdvancedAuctionItemsSubmitHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
