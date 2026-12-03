import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdvancedAuctionItemsGetRequestSchema,
  AdvancedAuctionItemsSubmitRequestSchema,
} from '../components'

export const advancedAuctionHandler = new Hono()
  .post(
    '/advanced_auction/items/get',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', AdvancedAuctionItemsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced_auction/items/submit',
    sValidator(
      'query',
      v.partial(
        v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
      ),
    ),
    sValidator('json', AdvancedAuctionItemsSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
