import { Elysia, t } from 'elysia'
import {
  ConnectedDevicesResponseSchema,
  DefaultErrorResponseEntitySchema,
  DeviceStatusSchema,
  DeviceStatusResponseSchema,
  InvalidFieldSchema,
} from '../../components/schemas'
import { MerchantsModel } from './model'

export const merchants = new Elysia()
  .model({
    ConnectedDevicesResponse: ConnectedDevicesResponseSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    DeviceStatus: DeviceStatusSchema,
    DeviceStatusResponse: DeviceStatusResponseSchema,
    InvalidField: InvalidFieldSchema,
  })
  .get('/merchants/:merchantAccount/connectedDevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.getMerchantsMerchantAccountConnectedDevicesParams,
    query: MerchantsModel.getMerchantsMerchantAccountConnectedDevicesQuery,
    response: {
      200: 'ConnectedDevicesResponse',
      308: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Cloud endpoints and connection'],
      summary: 'Get a list of connected devices',
      description:
        'Get a list of payment terminals or SDK installation IDs (in a Mobile solution) belonging to the specified merchant account that have an active cloud connection.  The `store` query parameter limits the list of devices to those belonging to a specific store under the specified merchant account. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'get-merchants-merchantAccount-connectedDevices',
    },
  })
  .post('/merchants/:merchantAccount/devices/:deviceId/async', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdAsyncParams,
    body: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdAsyncBody,
    response: {
      200: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdAsyncResponse200,
      308: t.Void(),
    },
    detail: {
      tags: ['Cloud endpoints and connection'],
      summary: 'Send a Terminal API request and receive an asynchronous response',
      description:
        'Sends a Terminal API request and receives the response asynchronously.\n\nThe request body is a JSON object containing a Terminal API request. For the structure, see the various request types under [Terminal API](https://docs.adyen.com/api-explorer/terminal-api/1/overview).\n\nA HTTP status code of **200 OK** is returned when the payment device is online and our backend has sent the request. The actual Terminal API response is returned as an event notification webhook to your event notification endpoint. See [Receiving an asynchronous result](https://docs.adyen.com/point-of-sale/design-your-integration/choose-your-architecture/cloud/#async).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'post-merchants-merchantAccount-devices-deviceId-async',
    },
  })
  .get('/merchants/:merchantAccount/devices/:deviceId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.getMerchantsMerchantAccountDevicesDeviceIdStatusParams,
    response: {
      200: 'DeviceStatusResponse',
      308: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Cloud endpoints and connection'],
      summary: 'Get the connection status of a device',
      description:
        'Check if the specified payment terminal or SDK installation ID (in an IPP Mobile solution) has an active cloud connection.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'get-merchants-merchantAccount-devices-deviceId-status',
    },
  })
  .post('/merchants/:merchantAccount/devices/:deviceId/sync', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdSyncParams,
    body: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdSyncBody,
    response: {
      200: MerchantsModel.postMerchantsMerchantAccountDevicesDeviceIdSyncResponse200,
      308: t.Void(),
    },
    detail: {
      tags: ['Cloud endpoints and connection'],
      summary: 'Send a Terminal API request and receive a synchronous response',
      description:
        'Sends a Terminal API request and receives the response synchronously.\n\nThe request body is a JSON object containing a Terminal API request. For the structure, see the various request types under [Terminal API](https://docs.adyen.com/api-explorer/terminal-api/1/overview).\n\nThe response returns a Terminal API response. See [Receiving a synchronous result](https://docs.adyen.com/point-of-sale/design-your-integration/choose-your-architecture/cloud/#sync).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'post-merchants-merchantAccount-devices-deviceId-sync',
    },
  })
