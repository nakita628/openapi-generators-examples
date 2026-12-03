import { Hono } from 'hono'
import { getEventConfigurationsHandler, patchEventConfigurationsHandler } from '../routes'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations',
    getEventConfigurationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/event-configurations',
    patchEventConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
