import { Hono } from 'hono'
import { postPosBatchHandler } from '../routes'

export const posHandler = new Hono().post(
  '/pos/batch',
  postPosBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
