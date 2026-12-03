import { Hono } from 'hono'
import { getGetPathwayHistoryHandler } from '../routes'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  getGetPathwayHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
