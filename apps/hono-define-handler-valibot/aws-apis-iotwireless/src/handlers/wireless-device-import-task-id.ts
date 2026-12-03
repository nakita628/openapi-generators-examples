import { Hono } from 'hono'
import { getWirelessDeviceImportTaskIdHandler2 } from '../routes'

export const wirelessDeviceImportTaskIdHandler = new Hono().get(
  '/wireless_device_import_task#id',
  getWirelessDeviceImportTaskIdHandler2(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
