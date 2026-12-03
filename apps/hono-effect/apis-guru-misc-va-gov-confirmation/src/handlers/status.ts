import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VeteranStatusRequestSchema } from '../components'

export const statusHandler = new Hono().post(
  '/status',
  sValidator('json', Schema.toStandardSchemaV1(VeteranStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
