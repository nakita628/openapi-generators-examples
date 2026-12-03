import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { VmSnapshotConfigSchema } from '../components'

export const vmSnapshotHandler = new Hono().put(
  '/vm.snapshot',
  tbValidator('json', VmSnapshotConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
