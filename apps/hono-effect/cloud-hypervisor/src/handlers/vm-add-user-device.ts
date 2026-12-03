import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmAddUserDeviceSchema } from '../components'

export const vmAddUserDeviceHandler = new Hono().put(
  '/vm.add-user-device',
  sValidator('json', Schema.toStandardSchemaV1(VmAddUserDeviceSchema)),
  (c) => { throw new Error('Not implemented') },
)
