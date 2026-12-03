import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RestoreConfigSchema } from '../components'

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  sValidator('json', Schema.toStandardSchemaV1(RestoreConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
