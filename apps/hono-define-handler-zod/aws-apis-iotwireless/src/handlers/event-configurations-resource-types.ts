import { Hono } from 'hono'
import {
  getEventConfigurationsResourceTypesHandler,
  patchEventConfigurationsResourceTypesHandler,
} from '../routes'

export const eventConfigurationsResourceTypesHandler = new Hono()
  .get(
    '/event-configurations-resource-types',
    getEventConfigurationsResourceTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/event-configurations-resource-types',
    patchEventConfigurationsResourceTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
