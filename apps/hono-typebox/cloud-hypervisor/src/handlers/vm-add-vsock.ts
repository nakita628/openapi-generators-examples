import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VsockConfigSchema } from '../components'

export const vmAddVsockHandler = new Hono().put(
  '/vm.add-vsock',
  tbValidator('json', VsockConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
