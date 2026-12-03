import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmSnapshotConfigSchema } from '../components'

export const vmSnapshotHandler = new Hono().put(
  '/vm.snapshot',
  sValidator('json', Schema.toStandardSchemaV1(VmSnapshotConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
