import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FindTerminalRequestSchema } from '../components'

export const findTerminalHandler = new Hono().post(
  '/findTerminal',
  sValidator('json', Schema.toStandardSchemaV1(FindTerminalRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
