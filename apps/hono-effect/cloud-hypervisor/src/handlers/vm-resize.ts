import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VmResizeSchema } from '../components'

export const vmResizeHandler = new Hono().put(
  '/vm.resize',
  sValidator('json', Schema.toStandardSchemaV1(VmResizeSchema)),
  (c) => { throw new Error('Not implemented') },
)
