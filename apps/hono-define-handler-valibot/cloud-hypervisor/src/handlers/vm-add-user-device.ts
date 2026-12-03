import { Hono } from 'hono'
import { putVmAddUserDeviceHandler } from '../routes'

export const vmAddUserDeviceHandler = new Hono().put(
  '/vm.add-user-device',
  putVmAddUserDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
