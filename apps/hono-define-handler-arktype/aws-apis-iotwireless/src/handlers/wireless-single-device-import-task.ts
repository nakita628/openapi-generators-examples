import { Hono } from 'hono'
import { postWirelessSingleDeviceImportTaskHandler } from '../routes'

export const wirelessSingleDeviceImportTaskHandler = new Hono().post(
  '/wireless_single_device_import_task',
  postWirelessSingleDeviceImportTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
