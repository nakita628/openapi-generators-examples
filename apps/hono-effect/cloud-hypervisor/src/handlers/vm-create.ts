import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmConfigSchema } from '../components'

export const vmCreateHandler = new Hono().put(
  '/vm.create',
  sValidator('json', Schema.toStandardSchemaV1(VmConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
