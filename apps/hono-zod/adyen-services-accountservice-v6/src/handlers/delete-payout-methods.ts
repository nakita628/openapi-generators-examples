import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeletePayoutMethodRequestSchema } from '../components'

export const deletePayoutMethodsHandler = new Hono().post(
  '/deletePayoutMethods',
  sValidator('json', DeletePayoutMethodRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
