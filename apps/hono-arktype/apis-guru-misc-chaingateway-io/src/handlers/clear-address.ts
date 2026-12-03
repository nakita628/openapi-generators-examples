import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ClearAddressRequestSchema } from '../components'

export const clearAddressHandler = new Hono().post(
  '/clearAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', ClearAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
