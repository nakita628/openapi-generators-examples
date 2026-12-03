import { Hono } from 'hono'
import {
  getWireDrawdownRequestsHandler,
  postWireDrawdownRequestsHandler,
  getWireDrawdownRequestsWireDrawdownRequestIdHandler,
} from '../routes'

export const wireDrawdownRequestsHandler = new Hono()
  .get(
    '/wire_drawdown_requests',
    getWireDrawdownRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wire_drawdown_requests',
    postWireDrawdownRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wire_drawdown_requests/:wire_drawdown_request_id',
    getWireDrawdownRequestsWireDrawdownRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
