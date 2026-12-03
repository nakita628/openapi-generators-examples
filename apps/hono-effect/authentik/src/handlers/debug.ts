import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ServerLogRequestSchema } from '../components'

export const debugHandler = new Hono().post(
  '/debug/log/',
  sValidator('json', Schema.toStandardSchemaV1(ServerLogRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
