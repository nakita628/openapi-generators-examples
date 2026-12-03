import { Hono } from 'hono'
import {
  getSessionConfigurationsHandler,
  putSessionConfigurationsHandler,
  deleteSessionConfigurationsHandler,
} from '../routes'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    getSessionConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/session_configurations',
    putSessionConfigurationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/session_configurations',
    deleteSessionConfigurationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
