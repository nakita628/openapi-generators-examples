import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmAddUserDeviceSchema } from '../components'

export const vmAddUserDeviceHandler = new Hono().put(
  '/vm.add-user-device',
  tbValidator('json', VmAddUserDeviceSchema),
  (c) => { throw new Error('Not implemented') },
)
