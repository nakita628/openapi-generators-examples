import { Hono } from 'hono'
import { getGetfullnamematchHandler } from '../routes'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  getGetfullnamematchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
