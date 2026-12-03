import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmResizeDiskSchema } from '../components'

export const vmResizeDiskHandler = new Hono().put(
  '/vm.resize-disk',
  tbValidator('json', VmResizeDiskSchema),
  (c) => { throw new Error('Not implemented') },
)
