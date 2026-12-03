import { Hono } from 'hono'
import { getSummariesImagetagsHandler } from '../routes'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  getSummariesImagetagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
