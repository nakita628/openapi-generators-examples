import { Hono } from 'hono'
import { getEnvironmentIndexHandler } from '../routes'

export const environmentHandler = new Hono().get(
  '/environment/',
  getEnvironmentIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
