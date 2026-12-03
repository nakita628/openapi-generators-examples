import { Hono } from 'hono'
import { postDatafeedstatusesBatchHandler } from '../routes'

export const datafeedstatusesHandler = new Hono().post(
  '/datafeedstatuses/batch',
  postDatafeedstatusesBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
