import { Hono } from 'hono'
import { getCoreVersionsHandler } from '../routes'

export const coreVersionsHandler = new Hono().get(
  '/core_versions',
  getCoreVersionsHandler(async (c) => { throw new Error('Not implemented') }),
)
