import { Hono } from 'hono'
import {
  getWirelessDeviceImportTaskIdHandler,
  deleteWirelessDeviceImportTaskIdHandler,
  patchWirelessDeviceImportTaskIdHandler,
  postWirelessDeviceImportTaskHandler,
} from '../routes'

export const wirelessDeviceImportTaskHandler = new Hono()
  .get(
    '/wireless_device_import_task/:Id',
    getWirelessDeviceImportTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless_device_import_task/:Id',
    deleteWirelessDeviceImportTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/wireless_device_import_task/:Id',
    patchWirelessDeviceImportTaskIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless_device_import_task',
    postWirelessDeviceImportTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
