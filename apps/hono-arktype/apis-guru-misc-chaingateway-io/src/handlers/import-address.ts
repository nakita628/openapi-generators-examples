import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ImportAddressRequestSchema } from '../components'

export const importAddressHandler = new Hono().post(
  '/importAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', ImportAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
