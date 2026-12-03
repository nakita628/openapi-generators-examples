import { Elysia, t } from 'elysia'
import { C2cModel } from './model'

export const c2c = new Elysia()
  .post('/c2c/v4/callback', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: C2cModel.postC2cV4CallbackQuery,
    body: C2cModel.postC2cV4CallbackBody,
    response: {
      204: t.Void(),
      400: C2cModel.postC2cV4CallbackResponse400,
      404: C2cModel.postC2cV4CallbackResponse404,
      501: C2cModel.postC2cV4CallbackResponse501,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Receives external device update reports',
      description:
        'External clouds can call this endpoint through their callback mechanism\nto report device updates. The format of the payload is driver specific.\n',
      operationId: 'postC2cV4Callback',
    },
  })
  .get('/c2c/v4/connectors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: C2cModel.getC2cV4ConnectorsQuery,
    headers: C2cModel.getC2cV4ConnectorsHeaders,
    response: {
      200: C2cModel.getC2cV4ConnectorsResponse200,
      400: C2cModel.getC2cV4ConnectorsResponse400,
      401: C2cModel.getC2cV4ConnectorsResponse401,
      403: C2cModel.getC2cV4ConnectorsResponse403,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Gets a list of connectors',
      description: 'Gets a list of cloud-to-cloud connectors for the project `projectId`.\n',
      operationId: 'getC2cV4Connectors',
      security: [{ Bearer: [] }],
    },
  })
  .post('/c2c/v4/connectors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: C2cModel.postC2cV4ConnectorsQuery,
    headers: C2cModel.postC2cV4ConnectorsHeaders,
    body: C2cModel.postC2cV4ConnectorsBody,
    response: {
      200: C2cModel.postC2cV4ConnectorsResponse200,
      400: C2cModel.postC2cV4ConnectorsResponse400,
      401: C2cModel.postC2cV4ConnectorsResponse401,
      403: C2cModel.postC2cV4ConnectorsResponse403,
      404: C2cModel.postC2cV4ConnectorsResponse404,
      409: C2cModel.postC2cV4ConnectorsResponse409,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Creates a connector',
      description:
        'Registers a cloud-to-cloud connector between the HERE Tracking project `projectId`\nand an external cloud using the cloud-to-cloud driver `driverId`\nand the external cloud access credentials.\n',
      operationId: 'postC2cV4Connectors',
      security: [{ Bearer: [] }],
    },
  })
  .get('/c2c/v4/connectors/ext-devices/:externalDeviceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdParams,
    query: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdQuery,
    headers: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdHeaders,
    response: {
      200: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse200,
      400: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse400,
      401: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse401,
      403: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse403,
      404: C2cModel.getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Gets connector identifiers for an external device',
      description: 'Gets identifiers for connectors to which an external device belongs.',
      operationId: 'getC2cV4ConnectorsExtDevicesByExternalDeviceId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/c2c/v4/connectors/:connectorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: C2cModel.getC2cV4ConnectorsByConnectorIdParams,
    response: {
      200: C2cModel.getC2cV4ConnectorsByConnectorIdResponse200,
      400: C2cModel.getC2cV4ConnectorsByConnectorIdResponse400,
      401: C2cModel.getC2cV4ConnectorsByConnectorIdResponse401,
      403: C2cModel.getC2cV4ConnectorsByConnectorIdResponse403,
      404: C2cModel.getC2cV4ConnectorsByConnectorIdResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Gets a connector info',
      description: 'Gets connector info for the connector `connectorId`.',
      operationId: 'getC2cV4ConnectorsByConnectorId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/c2c/v4/connectors/:connectorId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: C2cModel.putC2cV4ConnectorsByConnectorIdParams,
    body: C2cModel.putC2cV4ConnectorsByConnectorIdBody,
    response: {
      200: C2cModel.putC2cV4ConnectorsByConnectorIdResponse200,
      400: C2cModel.putC2cV4ConnectorsByConnectorIdResponse400,
      401: C2cModel.putC2cV4ConnectorsByConnectorIdResponse401,
      403: C2cModel.putC2cV4ConnectorsByConnectorIdResponse403,
      404: C2cModel.putC2cV4ConnectorsByConnectorIdResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Updates a connector info',
      description: 'Updates the connector `connectorId` info.',
      operationId: 'putC2cV4ConnectorsByConnectorId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/c2c/v4/connectors/:connectorId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: C2cModel.deleteC2cV4ConnectorsByConnectorIdParams,
    query: C2cModel.deleteC2cV4ConnectorsByConnectorIdQuery,
    response: {
      204: t.Void(),
      400: C2cModel.deleteC2cV4ConnectorsByConnectorIdResponse400,
      401: C2cModel.deleteC2cV4ConnectorsByConnectorIdResponse401,
      403: C2cModel.deleteC2cV4ConnectorsByConnectorIdResponse403,
      404: C2cModel.deleteC2cV4ConnectorsByConnectorIdResponse404,
      412: C2cModel.deleteC2cV4ConnectorsByConnectorIdResponse412,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Deletes a connector',
      description: 'Deletes the connector `connectorId`.',
      operationId: 'deleteC2cV4ConnectorsByConnectorId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/c2c/v4/connectors/:connectorId/ext-devices', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesParams,
    query: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesQuery,
    headers: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesHeaders,
    response: {
      200: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesResponse200,
      400: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesResponse400,
      401: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesResponse401,
      403: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesResponse403,
      404: C2cModel.getC2cV4ConnectorsByConnectorIdExtDevicesResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Gets all external devices under a connector',
      description: 'Gets all external devices under the connector `connectorId`.',
      operationId: 'getC2cV4ConnectorsByConnectorIdExtDevices',
      security: [{ Bearer: [] }],
    },
  })
  .post('/c2c/v4/connectors/:connectorId/ext-devices', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesParams,
    headers: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesHeaders,
    body: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesBody,
    response: {
      204: t.Void(),
      400: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesResponse400,
      401: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesResponse401,
      403: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesResponse403,
      404: C2cModel.postC2cV4ConnectorsByConnectorIdExtDevicesResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Adds external devices to a connector',
      description: 'Adds external devices to the connector `connectorId`.',
      operationId: 'postC2cV4ConnectorsByConnectorIdExtDevices',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/c2c/v4/connectors/:connectorId/ext-devices-batch', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchParams,
    headers: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchHeaders,
    body: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchBody,
    response: {
      204: t.Void(),
      400: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse400,
      401: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse401,
      403: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse403,
      404: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse404,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Removes a batch of external devices from a connector',
      description: 'Removes a batch of external devices from the connector `connectorId`.',
      operationId: 'deleteC2cV4ConnectorsByConnectorIdExtDevicesBatch',
      security: [{ Bearer: [] }],
    },
  })
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices/:externalDeviceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdParams,
      headers: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdHeaders,
      response: {
        204: t.Void(),
        400: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse400,
        401: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse401,
        403: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse403,
        404: C2cModel.deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse404,
      },
      detail: {
        tags: ['C2C'],
        summary: 'Removes an external device from a connector',
        description:
          'Removes the external device `externalDeviceId` from the connector `connectorId`.',
        operationId: 'deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceId',
        security: [{ Bearer: [] }],
      },
    },
  )
  .get('/c2c/v4/drivers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: C2cModel.getC2cV4DriversQuery,
    headers: C2cModel.getC2cV4DriversHeaders,
    response: {
      200: C2cModel.getC2cV4DriversResponse200,
      400: C2cModel.getC2cV4DriversResponse400,
      401: C2cModel.getC2cV4DriversResponse401,
      403: C2cModel.getC2cV4DriversResponse403,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Gets a list of drivers',
      description: 'Gets all cloud-to-cloud drivers that a user is authorized to use.',
      operationId: 'getC2cV4Drivers',
      security: [{ Bearer: [] }],
    },
  })
  .post('/c2c/v4/drivers/:driverId/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: C2cModel.postC2cV4DriversByDriverIdVerifyParams,
    body: C2cModel.postC2cV4DriversByDriverIdVerifyBody,
    response: {
      200: t.Void(),
      400: C2cModel.postC2cV4DriversByDriverIdVerifyResponse400,
      401: C2cModel.postC2cV4DriversByDriverIdVerifyResponse401,
      404: C2cModel.postC2cV4DriversByDriverIdVerifyResponse404,
      501: C2cModel.postC2cV4DriversByDriverIdVerifyResponse501,
    },
    detail: {
      tags: ['C2C'],
      summary: 'Validate and verify external cloud credentials for driver',
      description:
        'External cloud credentials to be validated for structure and fields provided.\nVerify external cloud authentication status.\n',
      operationId: 'postC2cV4DriversByDriverIdVerify',
    },
  })
  .get('/c2c/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: C2cModel.getC2cV4HealthResponse200, 500: t.Void() },
    detail: { tags: ['C2C'], summary: 'Gets service health', operationId: 'getC2cV4Health' },
  })
  .get('/c2c/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: C2cModel.getC2cV4VersionResponse200, 500: t.Void() },
    detail: { tags: ['C2C'], summary: 'Gets service version', operationId: 'getC2cV4Version' },
  })
