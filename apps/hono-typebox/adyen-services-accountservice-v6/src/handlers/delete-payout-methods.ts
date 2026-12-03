import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeletePayoutMethodRequestSchema } from '../components'

export const deletePayoutMethodsHandler = new Hono().post(
  '/deletePayoutMethods',
  tbValidator('json', DeletePayoutMethodRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
