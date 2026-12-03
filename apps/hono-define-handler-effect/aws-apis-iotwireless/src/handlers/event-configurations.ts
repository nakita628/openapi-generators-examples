import { Hono } from 'hono'
import {
  getEventConfigurationsIdentifierIdentifierTypeHandler,
  patchEventConfigurationsIdentifierIdentifierTypeHandler,
} from '../routes'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    getEventConfigurationsIdentifierIdentifierTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/event-configurations/:Identifier#identifierType',
    patchEventConfigurationsIdentifierIdentifierTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
