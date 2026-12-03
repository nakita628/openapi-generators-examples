import { Hono } from 'hono'
import { getResolutionsHandler } from '../routes'

export const resolutionsHandler = new Hono().get(
  '/resolutions',
  getResolutionsHandler(async (c) => { throw new Error('Not implemented') }),
)
