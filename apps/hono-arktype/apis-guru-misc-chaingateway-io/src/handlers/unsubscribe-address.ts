import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UnsubscribeAddressRequestSchema } from '../components'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', UnsubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
