import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmResizeZoneSchema } from '../components'

export const vmResizeZoneHandler = new Hono().put(
  '/vm.resize-zone',
  sValidator('json', VmResizeZoneSchema),
  (c) => { throw new Error('Not implemented') },
)
