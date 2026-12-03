import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DiskConfigSchema } from '../components'

export const vmAddDiskHandler = new Hono().put(
  '/vm.add-disk',
  sValidator('json', Schema.toStandardSchemaV1(DiskConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
