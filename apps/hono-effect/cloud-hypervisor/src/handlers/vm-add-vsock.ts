import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VsockConfigSchema } from '../components'

export const vmAddVsockHandler = new Hono().put(
  '/vm.add-vsock',
  sValidator('json', Schema.toStandardSchemaV1(VsockConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
