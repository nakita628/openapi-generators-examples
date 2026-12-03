import { Hono } from 'hono'
import { getHeikinashicandlesHandler } from '../routes'

export const heikinashicandlesHandler = new Hono().get(
  '/heikinashicandles',
  getHeikinashicandlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
