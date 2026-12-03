import { Hono } from 'hono'
import { getPivotPointsHlHandler } from '../routes'

export const pivotPointsHlHandler = new Hono().get(
  '/pivot_points_hl',
  getPivotPointsHlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
