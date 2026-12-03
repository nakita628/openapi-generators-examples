import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  GatewayRequestLogSchema,
} from '../../components/schemas'
import { GatewayRequestLogsModel } from './model'

export const gatewayRequestLogs = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    GatewayRequestLog: GatewayRequestLogSchema,
  })
  .get('/gateway_request_logs/:gateway-request-log-log-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GatewayRequestLogsModel.retrieve_a_gateway_request_logParams,
    headers: GatewayRequestLogsModel.retrieve_a_gateway_request_logHeaders,
    response: {
      200: GatewayRequestLogsModel.retrieve_a_gateway_request_logResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gateway_request_logs'],
      summary: 'Retrieve a gateway request log',
      operationId: 'retrieve_a_gateway_request_log',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/gateway_request_logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GatewayRequestLogsModel.list_gateway_request_logsQuery,
    headers: GatewayRequestLogsModel.list_gateway_request_logsHeaders,
    response: {
      200: GatewayRequestLogsModel.list_gateway_request_logsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['gateway_request_logs'],
      summary: 'List gateway request logs',
      operationId: 'list_gateway_request_logs',
      security: [{ BasicAuth: [] }],
    },
  })
