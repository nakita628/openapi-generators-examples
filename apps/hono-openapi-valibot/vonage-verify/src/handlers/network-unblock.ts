import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorThrottledSchema,
  NetworkUnblockSchema,
  NetworkUnblockResponseForbiddenSchema,
  NetworkUnblockResponseInvalidDurationSchema,
  NetworkUnblockResponseNotFoundSchema,
  NetworkUnblockResponseOkSchema,
  NetworkUnblockResponseUnprocessableNetworkSchema,
} from '../components'

export const networkUnblockHandler = new Hono().post(
  '/network-unblock',
  describeRoute({
    description:
      'Request to unblock a network that has been blocked due to potential fraud detection\n<div class="Vlt-callout Vlt-callout--critical">\n  <div class="Vlt-callout__content">\n    <h4>Network Unblock is switched off by default.</h4>\n    Please contact Sales to enable the Network Unblock API for your account.\n  </div>\n</div>',
    operationId: 'networkUnblock',
    responses: {
      '202': {
        content: { 'application/json': { schema: resolver(NetworkUnblockResponseOkSchema) } },
        description: 'Accepted',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(NetworkUnblockResponseForbiddenSchema) },
        },
        description: 'Forbidden',
      },
      '404': {
        content: { 'application/json': { schema: resolver(NetworkUnblockResponseNotFoundSchema) } },
        description: 'Not Found',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              v.union([
                NetworkUnblockResponseUnprocessableNetworkSchema,
                NetworkUnblockResponseInvalidDurationSchema,
              ]),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ErrorThrottledSchema) } },
        description: 'Rate Limited',
      },
    },
    summary: 'Request a network unblock',
    tags: ['Fraud Management'],
  }),
  validator('json', NetworkUnblockSchema),
  (c) => { throw new Error('Not implemented') },
)
