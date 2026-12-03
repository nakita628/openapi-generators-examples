import { Hono } from 'hono'
import { getWebConfigurationPageHandler, getWebConfigurationPagesHandler } from '../routes'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    getWebConfigurationPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/web/ConfigurationPages',
    getWebConfigurationPagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
