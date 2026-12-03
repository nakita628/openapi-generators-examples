import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NewAddressRequestSchema } from '../components'

export const newAddressHandler = new Hono().post(
  '/newAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', NewAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
