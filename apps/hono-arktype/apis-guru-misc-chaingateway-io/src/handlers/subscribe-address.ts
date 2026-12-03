import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SubscribeAddressRequestSchema } from '../components'

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', SubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
