import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DeviceConfigSchema } from '../components'

export const vmAddDeviceHandler = new Hono().put(
  '/vm.add-device',
  sValidator('json', DeviceConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
