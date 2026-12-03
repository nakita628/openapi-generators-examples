import { Hono } from 'hono'
import { getTopModelsHandler } from '../routes'

export const topModelsHandler = new Hono().get(
  '/topModels',
  getTopModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
