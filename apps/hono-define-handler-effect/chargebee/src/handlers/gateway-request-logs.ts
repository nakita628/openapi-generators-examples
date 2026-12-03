import { Hono } from 'hono'
import {
  getGatewayRequestLogsGatewayRequestLogLogIdHandler,
  getGatewayRequestLogsHandler,
} from '../routes'

export const gatewayRequestLogsHandler = new Hono()
  .get(
    '/gateway_request_logs/:gateway-request-log-log-id',
    getGatewayRequestLogsGatewayRequestLogLogIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gateway_request_logs',
    getGatewayRequestLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
