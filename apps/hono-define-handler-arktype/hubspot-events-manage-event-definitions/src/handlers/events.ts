import { Hono } from 'hono'
import {
  getEvents202609EventDefinitionsHandler,
  postEvents202609EventDefinitionsHandler,
  getEvents202609EventDefinitionsEventNameHandler,
  deleteEvents202609EventDefinitionsEventNameHandler,
  patchEvents202609EventDefinitionsEventNameHandler,
  postEvents202609EventDefinitionsEventNamePropertyHandler,
  deleteEvents202609EventDefinitionsEventNamePropertyPropertyNameHandler,
  patchEvents202609EventDefinitionsEventNamePropertyPropertyNameHandler,
  postEvents202609SendBatchHandler,
} from '../routes'

export const eventsHandler = new Hono()
  .get(
    '/events/2026-09/event-definitions',
    getEvents202609EventDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/2026-09/event-definitions',
    postEvents202609EventDefinitionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/events/2026-09/event-definitions/:eventName',
    getEvents202609EventDefinitionsEventNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName',
    deleteEvents202609EventDefinitionsEventNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName',
    patchEvents202609EventDefinitionsEventNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/2026-09/event-definitions/:eventName/property',
    postEvents202609EventDefinitionsEventNamePropertyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    deleteEvents202609EventDefinitionsEventNamePropertyPropertyNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/events/2026-09/event-definitions/:eventName/property/:propertyName',
    patchEvents202609EventDefinitionsEventNamePropertyPropertyNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/events/2026-09/send/batch',
    postEvents202609SendBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
