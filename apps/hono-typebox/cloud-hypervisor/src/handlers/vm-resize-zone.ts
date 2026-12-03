import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmResizeZoneSchema } from '../components'

export const vmResizeZoneHandler = new Hono().put(
  '/vm.resize-zone',
  tbValidator('json', VmResizeZoneSchema),
  (c) => { throw new Error('Not implemented') },
)
