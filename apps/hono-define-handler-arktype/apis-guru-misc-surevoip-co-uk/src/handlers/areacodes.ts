import { Hono } from 'hono'
import { getAreacodesHandler } from '../routes'

export const areacodesHandler = new Hono().get(
  '/areacodes',
  getAreacodesHandler(async (c) => { throw new Error('Not implemented') }),
)
