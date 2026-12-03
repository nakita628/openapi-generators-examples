import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NetworkUnblockResponseOkSchema)),
          },
        },
        description: 'Accepted',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NetworkUnblockResponseForbiddenSchema)),
          },
        },
        description: 'Forbidden',
      },
      '404': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NetworkUnblockResponseNotFoundSchema)),
          },
        },
        description: 'Not Found',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  NetworkUnblockResponseUnprocessableNetworkSchema,
                  NetworkUnblockResponseInvalidDurationSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Rate Limited',
      },
    },
    summary: 'Request a network unblock',
    tags: ['Fraud Management'],
  }),
  validator('json', Schema.toStandardSchemaV1(NetworkUnblockSchema)),
  (c) => { throw new Error('Not implemented') },
)
