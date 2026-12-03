import { Hono } from 'hono'
import { putVmRemoveDeviceHandler } from '../routes'

export const vmRemoveDeviceHandler = new Hono().put(
  '/vm.remove-device',
  putVmRemoveDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
