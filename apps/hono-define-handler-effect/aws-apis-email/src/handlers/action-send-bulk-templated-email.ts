import { Hono } from 'hono'
import {
  getActionSendBulkTemplatedEmailHandler,
  postActionSendBulkTemplatedEmailHandler,
} from '../routes'

export const actionSendBulkTemplatedEmailHandler = new Hono()
  .get(
    '/#Action=SendBulkTemplatedEmail',
    getActionSendBulkTemplatedEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SendBulkTemplatedEmail',
    postActionSendBulkTemplatedEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
