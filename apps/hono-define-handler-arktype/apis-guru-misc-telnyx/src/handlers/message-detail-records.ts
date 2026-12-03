import { Hono } from 'hono'
import {
  getMessageDetailRecordsHandler,
  getMessageDetailRecordsIdMessageBodyHandler,
} from '../routes'

export const messageDetailRecordsHandler = new Hono()
  .get(
    '/message_detail_records',
    getMessageDetailRecordsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/message_detail_records/:id/message_body',
    getMessageDetailRecordsIdMessageBodyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
