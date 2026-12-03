import { Hono } from 'hono'
import { getGetInactiveModelsHandler } from '../routes'

export const getInactiveModelsHandler = new Hono().get(
  '/getInactiveModels',
  getGetInactiveModelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
