import { Hono } from 'hono'
import {
  getActionCancelSpotInstanceRequestsHandler,
  postActionCancelSpotInstanceRequestsHandler,
} from '../routes'

export const actionCancelSpotInstanceRequestsHandler = new Hono()
  .get(
    '/#Action=CancelSpotInstanceRequests',
    getActionCancelSpotInstanceRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelSpotInstanceRequests',
    postActionCancelSpotInstanceRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
