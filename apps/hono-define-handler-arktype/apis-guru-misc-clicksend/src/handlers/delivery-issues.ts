import { Hono } from 'hono'
import { getDeliveryIssuesHandler, postDeliveryIssuesHandler } from '../routes'

export const deliveryIssuesHandler = new Hono()
  .get(
    '/delivery-issues',
    getDeliveryIssuesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/delivery-issues',
    postDeliveryIssuesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
