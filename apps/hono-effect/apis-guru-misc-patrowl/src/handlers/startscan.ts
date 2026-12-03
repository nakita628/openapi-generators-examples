import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ScanDefinitionSchema } from '../components'

export const startscanHandler = new Hono().post(
  '/startscan',
  sValidator('json', Schema.toStandardSchemaV1(ScanDefinitionSchema)),
  (c) => { throw new Error('Not implemented') },
)
