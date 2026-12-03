import { Hono } from 'hono'
import {
  putWirelessDevicesIdThingHandler,
  deleteWirelessDevicesIdThingHandler,
  getWirelessDevicesHandler,
  postWirelessDevicesHandler,
  deleteWirelessDevicesIdDataMessageIdHandler,
  deleteWirelessDevicesIdHandler,
  patchWirelessDevicesIdHandler,
  patchWirelessDevicesIdentifierDeregisterHandler,
  getWirelessDevicesIdentifierIdentifierTypeHandler,
  getWirelessDevicesIdStatisticsHandler,
  getWirelessDevicesIdDataHandler,
  postWirelessDevicesIdDataHandler,
  postWirelessDevicesIdTestHandler,
} from '../routes'

export const wirelessDevicesHandler = new Hono()
  .put(
    '/wireless-devices/:Id/thing',
    putWirelessDevicesIdThingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-devices/:Id/thing',
    deleteWirelessDevicesIdThingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-devices',
    getWirelessDevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-devices',
    postWirelessDevicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    deleteWirelessDevicesIdDataMessageIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless-devices/:Id',
    deleteWirelessDevicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless-devices/:Id',
    patchWirelessDevicesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    patchWirelessDevicesIdentifierDeregisterHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-devices/:Identifier#identifierType',
    getWirelessDevicesIdentifierIdentifierTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-devices/:Id/statistics',
    getWirelessDevicesIdStatisticsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless-devices/:Id/data',
    getWirelessDevicesIdDataHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-devices/:Id/data',
    postWirelessDevicesIdDataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless-devices/:Id/test',
    postWirelessDevicesIdTestHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
