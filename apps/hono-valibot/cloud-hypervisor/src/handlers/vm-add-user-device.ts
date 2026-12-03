import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmAddUserDeviceSchema } from '../components'

export const vmAddUserDeviceHandler = new Hono().put(
  '/vm.add-user-device',
  sValidator('json', VmAddUserDeviceSchema),
  (c) => { throw new Error('Not implemented') },
)
