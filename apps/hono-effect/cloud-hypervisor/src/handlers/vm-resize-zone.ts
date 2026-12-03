import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmResizeZoneSchema } from '../components'

export const vmResizeZoneHandler = new Hono().put(
  '/vm.resize-zone',
  sValidator('json', Schema.toStandardSchemaV1(VmResizeZoneSchema)),
  (c) => { throw new Error('Not implemented') },
)
