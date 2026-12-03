import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NetConfigSchema } from '../components'

export const vmAddNetHandler = new Hono().put(
  '/vm.add-net',
  sValidator('json', Schema.toStandardSchemaV1(NetConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
