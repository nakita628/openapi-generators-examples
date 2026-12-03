import { Hono } from 'hono'
import { getV1NutritionHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  getV1NutritionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
