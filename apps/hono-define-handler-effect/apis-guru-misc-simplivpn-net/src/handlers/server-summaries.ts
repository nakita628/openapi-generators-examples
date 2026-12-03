import { Hono } from 'hono'
import { getServerSummariesHandler } from '../routes'

export const serverSummariesHandler = new Hono().get(
  '/server-summaries',
  getServerSummariesHandler(async (c) => { throw new Error('Not implemented') }),
)
