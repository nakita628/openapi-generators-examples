import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AdvancedAuctionItemsGetRequestSchema,
  AdvancedAuctionItemsSubmitRequestSchema,
} from '../components'

export const advancedAuctionHandler = new Hono()
  .post(
    '/advanced_auction/items/get',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', AdvancedAuctionItemsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced_auction/items/submit',
    tbValidator(
      'query',
      Type.Object({
        ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
      }),
    ),
    tbValidator('json', AdvancedAuctionItemsSubmitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
