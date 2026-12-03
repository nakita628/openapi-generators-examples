import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmRemoveDeviceSchema } from '../components'

export const vmRemoveDeviceHandler = new Hono().put(
  '/vm.remove-device',
  tbValidator('json', VmRemoveDeviceSchema),
  (c) => { throw new Error('Not implemented') },
)
