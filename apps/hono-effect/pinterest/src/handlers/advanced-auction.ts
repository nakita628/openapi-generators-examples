import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AdvancedAuctionItemsGetRequestSchema,
  AdvancedAuctionItemsSubmitRequestSchema,
} from '../components'

export const advancedAuctionHandler = new Hono()
  .post(
    '/advanced_auction/items/get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdvancedAuctionItemsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced_auction/items/submit',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdvancedAuctionItemsSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
