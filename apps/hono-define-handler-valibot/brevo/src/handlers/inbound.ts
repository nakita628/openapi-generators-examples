import { Hono } from 'hono'
import {
  getInboundEventsHandler,
  getInboundEventsUuidHandler,
  getInboundAttachmentsDownloadTokenHandler,
} from '../routes'

export const inboundHandler = new Hono()
  .get(
    '/inbound/events',
    getInboundEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inbound/events/:uuid',
    getInboundEventsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inbound/attachments/:downloadToken',
    getInboundAttachmentsDownloadTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
