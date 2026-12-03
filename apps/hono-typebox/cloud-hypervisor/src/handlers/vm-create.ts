import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmConfigSchema } from '../components'

export const vmCreateHandler = new Hono().put(
  '/vm.create',
  tbValidator('json', VmConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
