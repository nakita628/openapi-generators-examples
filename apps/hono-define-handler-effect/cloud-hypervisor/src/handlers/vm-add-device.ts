import { Hono } from 'hono'
import { putVmAddDeviceHandler } from '../routes'

export const vmAddDeviceHandler = new Hono().put(
  '/vm.add-device',
  putVmAddDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
