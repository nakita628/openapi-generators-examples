import { Hono } from 'hono'
import { getGetModelsHandler } from '../routes'

export const getModelsHandler = new Hono().get(
  '/getModels',
  getGetModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
