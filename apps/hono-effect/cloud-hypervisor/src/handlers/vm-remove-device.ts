import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmRemoveDeviceSchema } from '../components'

export const vmRemoveDeviceHandler = new Hono().put(
  '/vm.remove-device',
  sValidator('json', Schema.toStandardSchemaV1(VmRemoveDeviceSchema)),
  (c) => { throw new Error('Not implemented') },
)
