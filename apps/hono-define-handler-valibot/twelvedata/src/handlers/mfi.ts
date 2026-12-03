import { Hono } from 'hono'
import { getMfiHandler } from '../routes'

export const mfiHandler = new Hono().get(
  '/mfi',
  getMfiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
