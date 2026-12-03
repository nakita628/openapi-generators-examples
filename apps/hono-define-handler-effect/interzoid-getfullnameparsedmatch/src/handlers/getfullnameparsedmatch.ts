import { Hono } from 'hono'
import { getGetfullnameparsedmatchHandler } from '../routes'

export const getfullnameparsedmatchHandler = new Hono().get(
  '/getfullnameparsedmatch',
  getGetfullnameparsedmatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
