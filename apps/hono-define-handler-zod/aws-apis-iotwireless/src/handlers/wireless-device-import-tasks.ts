import { Hono } from 'hono'
import { getWirelessDeviceImportTasksHandler } from '../routes'

export const wirelessDeviceImportTasksHandler = new Hono().get(
  '/wireless_device_import_tasks',
  getWirelessDeviceImportTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
