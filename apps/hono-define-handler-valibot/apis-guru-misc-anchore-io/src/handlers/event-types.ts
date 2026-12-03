import { Hono } from 'hono'
import { getEventTypesHandler } from '../routes'

export const eventTypesHandler = new Hono().get(
  '/event_types',
  getEventTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
