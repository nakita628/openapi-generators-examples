import { Hono } from 'hono'
import {
  putFuotaTasksIdMulticastGroupHandler,
  putFuotaTasksIdWirelessDeviceHandler,
  getFuotaTasksHandler,
  postFuotaTasksHandler,
  getFuotaTasksIdHandler,
  putFuotaTasksIdHandler,
  deleteFuotaTasksIdHandler,
  patchFuotaTasksIdHandler,
  deleteFuotaTasksIdMulticastGroupsMulticastGroupIdHandler,
  deleteFuotaTasksIdWirelessDevicesWirelessDeviceIdHandler,
  getFuotaTasksIdMulticastGroupsHandler,
} from '../routes'

export const fuotaTasksHandler = new Hono()
  .put(
    '/fuota-tasks/:Id/multicast-group',
    putFuotaTasksIdMulticastGroupHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fuota-tasks/:Id/wireless-device',
    putFuotaTasksIdWirelessDeviceHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fuota-tasks',
    getFuotaTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fuota-tasks',
    postFuotaTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fuota-tasks/:Id',
    getFuotaTasksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fuota-tasks/:Id',
    putFuotaTasksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fuota-tasks/:Id',
    deleteFuotaTasksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fuota-tasks/:Id',
    patchFuotaTasksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fuota-tasks/:Id/multicast-groups/:MulticastGroupId',
    deleteFuotaTasksIdMulticastGroupsMulticastGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fuota-tasks/:Id/wireless-devices/:WirelessDeviceId',
    deleteFuotaTasksIdWirelessDevicesWirelessDeviceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fuota-tasks/:Id/multicast-groups',
    getFuotaTasksIdMulticastGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
