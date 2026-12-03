import { Hono } from 'hono'
import { getModelYearDistHandler } from '../routes'

export const modelYearDistHandler = new Hono().get(
  '/modelYearDist',
  getModelYearDistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
