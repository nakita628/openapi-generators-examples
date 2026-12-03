import { Hono } from 'hono'
import { postEvents202609SendHandler, postEvents202609SendBatchHandler } from '../routes'

export const eventsHandler = new Hono()
  .post(
    '/events/2026-09/send',
    postEvents202609SendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/events/2026-09/send/batch',
    postEvents202609SendBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
