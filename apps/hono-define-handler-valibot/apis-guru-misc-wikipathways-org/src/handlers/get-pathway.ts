import { Hono } from 'hono'
import { getGetPathwayHandler } from '../routes'

export const getPathwayHandler = new Hono().get(
  '/getPathway',
  getGetPathwayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
