import { Hono } from 'hono'
import {
  putMulticastGroupsIdWirelessDeviceHandler,
  getMulticastGroupsIdSessionHandler,
  putMulticastGroupsIdSessionHandler,
  deleteMulticastGroupsIdSessionHandler,
  getMulticastGroupsHandler,
  postMulticastGroupsHandler,
  getMulticastGroupsIdHandler,
  deleteMulticastGroupsIdHandler,
  patchMulticastGroupsIdHandler,
  deleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdHandler,
  postMulticastGroupsIdDataHandler,
  postMulticastGroupsIdBulkHandler,
  patchMulticastGroupsIdBulkHandler,
} from '../routes'

export const multicastGroupsHandler = new Hono()
  .put(
    '/multicast-groups/:Id/wireless-device',
    putMulticastGroupsIdWirelessDeviceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/multicast-groups/:Id/session',
    getMulticastGroupsIdSessionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/multicast-groups/:Id/session',
    putMulticastGroupsIdSessionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/multicast-groups/:Id/session',
    deleteMulticastGroupsIdSessionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/multicast-groups',
    getMulticastGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/multicast-groups',
    postMulticastGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/multicast-groups/:Id',
    getMulticastGroupsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/multicast-groups/:Id',
    deleteMulticastGroupsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/multicast-groups/:Id',
    patchMulticastGroupsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/multicast-groups/:Id/wireless-devices/:WirelessDeviceId',
    deleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/multicast-groups/:Id/data',
    postMulticastGroupsIdDataHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/multicast-groups/:Id/bulk',
    postMulticastGroupsIdBulkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/multicast-groups/:Id/bulk',
    patchMulticastGroupsIdBulkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
