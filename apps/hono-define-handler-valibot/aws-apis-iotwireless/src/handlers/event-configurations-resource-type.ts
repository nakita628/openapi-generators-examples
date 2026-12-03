import { Hono } from 'hono'
import { getEventConfigurationsResourceTypeHandler } from '../routes'

export const eventConfigurationsResourceTypeHandler = new Hono().get(
  '/event-configurations#resourceType',
  getEventConfigurationsResourceTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
