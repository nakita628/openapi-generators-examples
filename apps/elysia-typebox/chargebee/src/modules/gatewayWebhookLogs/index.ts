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
  GatewayWebhookLogSchema,
} from '../../components/schemas'
import { GatewayWebhookLogsModel } from './model'

export const gatewayWebhookLogs = new Elysia()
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
    GatewayWebhookLog: GatewayWebhookLogSchema,
  })
  .get('/gateway_webhook_logs/:gateway-webhook-log-webhook-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GatewayWebhookLogsModel.retrieve_a_gateway_webhook_logParams,
    headers: GatewayWebhookLogsModel.retrieve_a_gateway_webhook_logHeaders,
    response: {
      200: GatewayWebhookLogsModel.retrieve_a_gateway_webhook_logResponse200,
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
      tags: ['gateway_webhook_logs'],
      summary: 'Retrieve a gateway webhook log',
      operationId: 'retrieve_a_gateway_webhook_log',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/gateway_webhook_logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GatewayWebhookLogsModel.list_gateway_webhook_logsQuery,
    headers: GatewayWebhookLogsModel.list_gateway_webhook_logsHeaders,
    response: {
      200: GatewayWebhookLogsModel.list_gateway_webhook_logsResponse200,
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
      tags: ['gateway_webhook_logs'],
      summary: 'List gateway webhook logs',
      operationId: 'list_gateway_webhook_logs',
      security: [{ BasicAuth: [] }],
    },
  })
