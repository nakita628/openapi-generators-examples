import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmRemoveDeviceSchema } from '../components'

export const vmRemoveDeviceHandler = new Hono().put(
  '/vm.remove-device',
  sValidator('json', VmRemoveDeviceSchema),
  (c) => { throw new Error('Not implemented') },
)
