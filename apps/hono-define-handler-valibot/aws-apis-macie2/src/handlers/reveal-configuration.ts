import { Hono } from 'hono'
import { getRevealConfigurationHandler, putRevealConfigurationHandler } from '../routes'

export const revealConfigurationHandler = new Hono()
  .get(
    '/reveal-configuration',
    getRevealConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reveal-configuration',
    putRevealConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
