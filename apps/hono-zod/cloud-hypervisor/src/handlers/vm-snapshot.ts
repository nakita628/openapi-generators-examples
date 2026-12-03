import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { VmSnapshotConfigSchema } from '../components'

export const vmSnapshotHandler = new Hono().put(
  '/vm.snapshot',
  sValidator('json', VmSnapshotConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
