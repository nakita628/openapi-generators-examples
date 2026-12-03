import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VsockConfigSchema } from '../components'

export const vmAddVsockHandler = new Hono().put(
  '/vm.add-vsock',
  sValidator('json', VsockConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
