import { Hono } from 'hono'
import { postDeletePayoutMethodsHandler } from '../routes'

export const deletePayoutMethodsHandler = new Hono().post(
  '/deletePayoutMethods',
  postDeletePayoutMethodsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
