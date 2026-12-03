import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AftermarketListingExpiryCreateSchema } from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    sValidator(
      'query',
      type({
        domains: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    sValidator('json', type(AftermarketListingExpiryCreateSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
