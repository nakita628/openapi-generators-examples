import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AftermarketListingExpiryCreateSchema } from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    sValidator(
      'query',
      z.object({
        domains: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    sValidator('json', z.array(AftermarketListingExpiryCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
