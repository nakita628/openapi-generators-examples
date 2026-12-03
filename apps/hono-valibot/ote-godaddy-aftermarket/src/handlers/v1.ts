import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AftermarketListingExpiryCreateSchema } from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    sValidator(
      'query',
      v.object({
        domains: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    sValidator('json', v.array(AftermarketListingExpiryCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
