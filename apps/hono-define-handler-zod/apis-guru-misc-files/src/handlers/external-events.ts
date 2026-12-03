import { Hono } from 'hono'
import {
  getExternalEventsHandler,
  postExternalEventsHandler,
  getExternalEventsIdHandler,
} from '../routes'

export const externalEventsHandler = new Hono()
  .get(
    '/external_events',
    getExternalEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/external_events',
    postExternalEventsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/external_events/:id',
    getExternalEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
