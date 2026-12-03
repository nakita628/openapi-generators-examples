import { Hono } from 'hono'
import { postCheckBalanceHandler } from '../routes'

export const checkBalanceHandler = new Hono().post(
  '/checkBalance',
  postCheckBalanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
