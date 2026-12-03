import { Hono } from 'hono'
import { getVersionHandler, optionsVersionHandler } from '../routes'

export const versionHandler = new Hono()
  .get(
    '/version',
    getVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/version',
    optionsVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
