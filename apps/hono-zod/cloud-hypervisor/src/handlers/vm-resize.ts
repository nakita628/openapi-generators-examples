import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmResizeSchema } from '../components'

export const vmResizeHandler = new Hono().put(
  '/vm.resize',
  sValidator('json', VmResizeSchema),
  (c) => { throw new Error('Not implemented') },
)
