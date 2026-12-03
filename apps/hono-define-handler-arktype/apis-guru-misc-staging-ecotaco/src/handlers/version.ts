import { Hono } from 'hono'
import { getVersionHandler } from '../routes'

export const versionHandler = new Hono().get(
  '/:version',
  getVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
