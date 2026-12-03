import { Hono } from 'hono'
import { postProductstatusesBatchHandler } from '../routes'

export const productstatusesHandler = new Hono().post(
  '/productstatuses/batch',
  postProductstatusesBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
