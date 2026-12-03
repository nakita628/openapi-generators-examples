import { Hono } from 'hono'
import { postSwapIndexesHandler } from '../routes'

export const swapIndexesHandler = new Hono().post(
  '/swap-indexes',
  postSwapIndexesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
