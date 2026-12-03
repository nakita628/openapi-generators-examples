import { Hono } from 'hono'
import { getSeerModelsIndexHandler } from '../routes'

export const seerHandler = new Hono().get(
  '/seer/models/',
  getSeerModelsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
