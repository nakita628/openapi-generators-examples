import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DeviceConfigSchema } from '../components'

export const vmAddDeviceHandler = new Hono().put(
  '/vm.add-device',
  tbValidator('json', DeviceConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
