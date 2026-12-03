import { Hono } from 'hono'
import {
  getMessagingHostedNumberOrdersHandler,
  postMessagingHostedNumberOrdersHandler,
  getMessagingHostedNumberOrdersIdHandler,
  postMessagingHostedNumberOrdersIdActionsFileUploadHandler,
} from '../routes'

export const messagingHostedNumberOrdersHandler = new Hono()
  .get(
    '/messaging_hosted_number_orders',
    getMessagingHostedNumberOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging_hosted_number_orders',
    postMessagingHostedNumberOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messaging_hosted_number_orders/:id',
    getMessagingHostedNumberOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messaging_hosted_number_orders/:id/actions/file_upload',
    postMessagingHostedNumberOrdersIdActionsFileUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
