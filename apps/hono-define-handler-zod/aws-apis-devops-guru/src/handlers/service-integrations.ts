import { Hono } from 'hono'
import { getServiceIntegrationsHandler, putServiceIntegrationsHandler } from '../routes'

export const serviceIntegrationsHandler = new Hono()
  .get(
    '/service-integrations',
    getServiceIntegrationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/service-integrations',
    putServiceIntegrationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
