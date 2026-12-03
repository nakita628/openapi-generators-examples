import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AftermarketListingExpiryCreateSchema } from '../components'

export const v1Handler = new Hono()
  .delete(
    '/v1/aftermarket/listings',
    tbValidator('query', Type.Object({ domains: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/aftermarket/listings/expiry',
    tbValidator('json', Type.Array(AftermarketListingExpiryCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
