import { Hono } from 'hono'
import { getGetColoredPathwayHandler } from '../routes'

export const getColoredPathwayHandler = new Hono().get(
  '/getColoredPathway',
  getGetColoredPathwayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
