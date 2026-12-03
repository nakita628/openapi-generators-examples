import { Hono } from 'hono'
import { getSettingsHandler, putSettingsHandler, getSettingsNameHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/_settings',
    getSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_settings',
    putSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_settings/:name',
    getSettingsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
