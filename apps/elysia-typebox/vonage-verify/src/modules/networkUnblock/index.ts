import { Elysia } from 'elysia'
import {
  ErrorThrottledSchema,
  NetworkUnblockSchema,
  NetworkUnblockResponseForbiddenSchema,
  NetworkUnblockResponseInvalidDurationSchema,
  NetworkUnblockResponseNotFoundSchema,
  NetworkUnblockResponseOkSchema,
  NetworkUnblockResponseUnprocessableNetworkSchema,
} from '../../components/schemas'
import { NetworkUnblockModel } from './model'

export const networkUnblock = new Elysia()
  .model({
    ErrorThrottled: ErrorThrottledSchema,
    NetworkUnblock: NetworkUnblockSchema,
    NetworkUnblockResponseForbidden: NetworkUnblockResponseForbiddenSchema,
    NetworkUnblockResponseInvalidDuration: NetworkUnblockResponseInvalidDurationSchema,
    NetworkUnblockResponseNotFound: NetworkUnblockResponseNotFoundSchema,
    NetworkUnblockResponseOk: NetworkUnblockResponseOkSchema,
    NetworkUnblockResponseUnprocessableNetwork: NetworkUnblockResponseUnprocessableNetworkSchema,
  })
  .post('/network-unblock', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkUnblock',
    response: {
      202: 'NetworkUnblockResponseOk',
      403: 'NetworkUnblockResponseForbidden',
      404: 'NetworkUnblockResponseNotFound',
      422: NetworkUnblockModel.networkUnblockResponse422,
      429: 'ErrorThrottled',
    },
    detail: {
      tags: ['Fraud Management'],
      summary: 'Request a network unblock',
      description:
        'Request to unblock a network that has been blocked due to potential fraud detection\n<div class="Vlt-callout Vlt-callout--critical">\n  <div class="Vlt-callout__content">\n    <h4>Network Unblock is switched off by default.</h4>\n    Please contact Sales to enable the Network Unblock API for your account.\n  </div>\n</div>',
      operationId: 'networkUnblock',
    },
  })
