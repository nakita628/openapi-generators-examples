import { Hono } from 'hono'
import { postAccountHolderBalanceHandler } from '../routes'

export const accountHolderBalanceHandler = new Hono().post(
  '/accountHolderBalance',
  postAccountHolderBalanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
