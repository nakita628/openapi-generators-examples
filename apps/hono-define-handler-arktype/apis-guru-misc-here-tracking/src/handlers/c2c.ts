import { Hono } from 'hono'
import {
  postC2cV4CallbackHandler,
  getC2cV4ConnectorsHandler,
  postC2cV4ConnectorsHandler,
  getC2cV4ConnectorsExtDevicesExternalDeviceIdHandler,
  getC2cV4ConnectorsConnectorIdHandler,
  putC2cV4ConnectorsConnectorIdHandler,
  deleteC2cV4ConnectorsConnectorIdHandler,
  getC2cV4ConnectorsConnectorIdExtDevicesHandler,
  postC2cV4ConnectorsConnectorIdExtDevicesHandler,
  deleteC2cV4ConnectorsConnectorIdExtDevicesBatchHandler,
  deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdHandler,
  getC2cV4DriversHandler,
  postC2cV4DriversDriverIdVerifyHandler,
  getC2cV4HealthHandler,
  getC2cV4VersionHandler,
} from '../routes'

export const c2cHandler = new Hono()
  .post(
    '/c2c/v4/callback',
    postC2cV4CallbackHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/connectors',
    getC2cV4ConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/c2c/v4/connectors',
    postC2cV4ConnectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/connectors/ext-devices/:externalDeviceId',
    getC2cV4ConnectorsExtDevicesExternalDeviceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/connectors/:connectorId',
    getC2cV4ConnectorsConnectorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/c2c/v4/connectors/:connectorId',
    putC2cV4ConnectorsConnectorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/c2c/v4/connectors/:connectorId',
    deleteC2cV4ConnectorsConnectorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    getC2cV4ConnectorsConnectorIdExtDevicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    postC2cV4ConnectorsConnectorIdExtDevicesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices-batch',
    deleteC2cV4ConnectorsConnectorIdExtDevicesBatchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices/:externalDeviceId',
    deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/c2c/v4/drivers',
    getC2cV4DriversHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/c2c/v4/drivers/:driverId/verify',
    postC2cV4DriversDriverIdVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/health',
    getC2cV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c2c/v4/version',
    getC2cV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
