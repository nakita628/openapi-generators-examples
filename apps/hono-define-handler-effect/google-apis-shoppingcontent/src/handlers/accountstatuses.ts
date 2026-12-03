import { Hono } from 'hono'
import { postAccountstatusesBatchHandler } from '../routes'

export const accountstatusesHandler = new Hono().post(
  '/accountstatuses/batch',
  postAccountstatusesBatchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
