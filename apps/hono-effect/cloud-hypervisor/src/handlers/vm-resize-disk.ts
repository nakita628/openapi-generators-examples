import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmResizeDiskSchema } from '../components'

export const vmResizeDiskHandler = new Hono().put(
  '/vm.resize-disk',
  sValidator('json', Schema.toStandardSchemaV1(VmResizeDiskSchema)),
  (c) => { throw new Error('Not implemented') },
)
