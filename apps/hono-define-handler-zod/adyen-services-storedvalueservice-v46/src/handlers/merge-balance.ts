import { Hono } from 'hono'
import { postMergeBalanceHandler } from '../routes'

export const mergeBalanceHandler = new Hono().post(
  '/mergeBalance',
  postMergeBalanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
