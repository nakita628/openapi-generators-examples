import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FsConfigSchema } from '../components'

export const vmAddFsHandler = new Hono().put(
  '/vm.add-fs',
  sValidator('json', Schema.toStandardSchemaV1(FsConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
