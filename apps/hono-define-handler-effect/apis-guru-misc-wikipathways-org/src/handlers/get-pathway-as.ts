import { Hono } from 'hono'
import { getGetPathwayAsHandler } from '../routes'

export const getPathwayAsHandler = new Hono().get(
  '/getPathwayAs',
  getGetPathwayAsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
