import { Hono } from 'hono'
import { getUpdatePathwayHandler } from '../routes'

export const updatePathwayHandler = new Hono().get(
  '/updatePathway',
  getUpdatePathwayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
