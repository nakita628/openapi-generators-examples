import { Hono } from 'hono'
import { getConfigurationHandler, putConfigurationHandler } from '../routes'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
    getConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/configuration',
    putConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
