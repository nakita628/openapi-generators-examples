import { Hono } from 'hono'
import { postAccounttaxBatchHandler } from '../routes'

export const accounttaxHandler = new Hono().post(
  '/accounttax/batch',
  postAccounttaxBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
