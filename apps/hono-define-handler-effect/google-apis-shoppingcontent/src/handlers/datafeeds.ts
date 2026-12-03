import { Hono } from 'hono'
import { postDatafeedsBatchHandler } from '../routes'

export const datafeedsHandler = new Hono().post(
  '/datafeeds/batch',
  postDatafeedsBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
