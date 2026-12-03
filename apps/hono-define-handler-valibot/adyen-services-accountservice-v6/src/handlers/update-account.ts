import { Hono } from 'hono'
import { postUpdateAccountHandler } from '../routes'

export const updateAccountHandler = new Hono().post(
  '/updateAccount',
  postUpdateAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
