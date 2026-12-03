import { Hono } from 'hono'
import { getStudioStudioIdHandler } from '../routes'

export const studioHandler = new Hono().get(
  '/studio/:studioId',
  getStudioStudioIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
