import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteAddressRequestSchema } from '../components'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', DeleteAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
