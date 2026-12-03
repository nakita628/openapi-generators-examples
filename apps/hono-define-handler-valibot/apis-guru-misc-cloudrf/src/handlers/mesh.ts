import { Hono } from 'hono'
import { getMeshHandler } from '../routes'

export const meshHandler = new Hono().get(
  '/mesh',
  getMeshHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
