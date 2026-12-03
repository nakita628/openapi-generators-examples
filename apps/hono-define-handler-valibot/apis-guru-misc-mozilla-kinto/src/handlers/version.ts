import { Hono } from 'hono'
import { getVersionHandler } from '../routes'

export const versionHandler = new Hono().get(
  '/__version__',
  getVersionHandler(async (c) => { throw new Error('Not implemented') }),
)
