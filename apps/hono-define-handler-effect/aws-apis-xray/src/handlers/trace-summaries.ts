import { Hono } from 'hono'
import { postTraceSummariesHandler } from '../routes'

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  postTraceSummariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
