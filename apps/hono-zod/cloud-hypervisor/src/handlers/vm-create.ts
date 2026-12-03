import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmConfigSchema } from '../components'

export const vmCreateHandler = new Hono().put(
  '/vm.create',
  sValidator('json', VmConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
