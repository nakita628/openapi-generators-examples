import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTerminalDetailsRequestSchema } from '../components'

export const getTerminalDetailsHandler = new Hono().post(
  '/getTerminalDetails',
  sValidator('json', Schema.toStandardSchemaV1(GetTerminalDetailsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
