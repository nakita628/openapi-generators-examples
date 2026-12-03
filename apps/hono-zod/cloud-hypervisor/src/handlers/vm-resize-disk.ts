import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmResizeDiskSchema } from '../components'

export const vmResizeDiskHandler = new Hono().put(
  '/vm.resize-disk',
  sValidator('json', VmResizeDiskSchema),
  (c) => { throw new Error('Not implemented') },
)
