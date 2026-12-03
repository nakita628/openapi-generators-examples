import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmResizeSchema } from '../components'

export const vmResizeHandler = new Hono().put(
  '/vm.resize',
  tbValidator('json', VmResizeSchema),
  (c) => { throw new Error('Not implemented') },
)
