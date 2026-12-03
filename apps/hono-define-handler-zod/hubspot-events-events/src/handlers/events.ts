import { Hono } from 'hono'
import {
  getEventsEventOccurrences202609Handler,
  getEventsEventOccurrences202609EventTypesHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/event-occurrences/2026-09',
    getEventsEventOccurrences202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/event-occurrences/2026-09/event-types',
    getEventsEventOccurrences202609EventTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
