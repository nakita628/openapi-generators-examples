import { Hono } from 'hono'
import { postGetTokenBalanceHandler } from '../routes'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  postGetTokenBalanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
