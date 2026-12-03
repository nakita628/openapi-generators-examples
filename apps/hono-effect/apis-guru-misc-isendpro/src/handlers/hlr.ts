import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { HLRrequestSchema } from '../components'

export const hlrHandler = new Hono().post(
  '/hlr',
  sValidator('json', Schema.toStandardSchemaV1(HLRrequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
