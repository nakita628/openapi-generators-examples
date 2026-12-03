import { Hono } from 'hono'
import {
  getActionCancelSpotFleetRequestsHandler,
  postActionCancelSpotFleetRequestsHandler,
} from '../routes'

export const actionCancelSpotFleetRequestsHandler = new Hono()
  .get(
    '/#Action=CancelSpotFleetRequests',
    getActionCancelSpotFleetRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelSpotFleetRequests',
    postActionCancelSpotFleetRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
