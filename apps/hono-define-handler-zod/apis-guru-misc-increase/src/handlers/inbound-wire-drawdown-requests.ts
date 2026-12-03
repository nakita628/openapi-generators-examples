import { Hono } from 'hono'
import {
  getInboundWireDrawdownRequestsHandler,
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler,
} from '../routes'

export const inboundWireDrawdownRequestsHandler = new Hono()
  .get(
    '/inbound_wire_drawdown_requests',
    getInboundWireDrawdownRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inbound_wire_drawdown_requests/:inbound_wire_drawdown_request_id',
    getInboundWireDrawdownRequestsInboundWireDrawdownRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
