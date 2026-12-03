import { Hono } from 'hono'
import { getModelsHandler } from '../routes'

export const modelsHandler = new Hono().get(
  '/models',
  getModelsHandler(async (c) => { throw new Error('Not implemented') }),
)
