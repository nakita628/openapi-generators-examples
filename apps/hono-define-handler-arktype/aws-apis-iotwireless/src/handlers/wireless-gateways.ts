import { Hono } from 'hono'
import {
  getWirelessGatewaysIdCertificateHandler,
  putWirelessGatewaysIdCertificateHandler,
  deleteWirelessGatewaysIdCertificateHandler,
  putWirelessGatewaysIdThingHandler,
  deleteWirelessGatewaysIdThingHandler,
  getWirelessGatewaysHandler,
  postWirelessGatewaysHandler,
  getWirelessGatewaysIdTasksHandler,
  postWirelessGatewaysIdTasksHandler,
  deleteWirelessGatewaysIdTasksHandler,
  deleteWirelessGatewaysIdHandler,
  patchWirelessGatewaysIdHandler,
  getWirelessGatewaysIdentifierIdentifierTypeHandler,
  getWirelessGatewaysIdFirmwareInformationHandler,
  getWirelessGatewaysIdStatisticsHandler,
} from '../routes'

export const wirelessGatewaysHandler = new Hono()
  .get(
    '/wireless-gateways/:Id/certificate',
    getWirelessGatewaysIdCertificateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless-gateways/:Id/certificate',
    putWirelessGatewaysIdCertificateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-gateways/:Id/certificate',
    deleteWirelessGatewaysIdCertificateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/wireless-gateways/:Id/thing',
    putWirelessGatewaysIdThingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-gateways/:Id/thing',
    deleteWirelessGatewaysIdThingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateways',
    getWirelessGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-gateways',
    postWirelessGatewaysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateways/:Id/tasks',
    getWirelessGatewaysIdTasksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-gateways/:Id/tasks',
    postWirelessGatewaysIdTasksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-gateways/:Id/tasks',
    deleteWirelessGatewaysIdTasksHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-gateways/:Id',
    deleteWirelessGatewaysIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless-gateways/:Id',
    patchWirelessGatewaysIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateways/:Identifier#identifierType',
    getWirelessGatewaysIdentifierIdentifierTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateways/:Id/firmware-information',
    getWirelessGatewaysIdFirmwareInformationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-gateways/:Id/statistics',
    getWirelessGatewaysIdStatisticsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
