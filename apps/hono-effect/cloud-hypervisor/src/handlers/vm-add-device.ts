import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeviceConfigSchema } from '../components'

export const vmAddDeviceHandler = new Hono().put(
  '/vm.add-device',
  sValidator('json', Schema.toStandardSchemaV1(DeviceConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
